"""Refresh official corpora, preserving the old copy until validation succeeds.

Usage: python -m backend.scripts.fetch_docs [--corpus NAME] [--list]
"""
from __future__ import annotations

import argparse
import hashlib
import json
import logging
import os
from pathlib import Path
import shutil
import stat
import subprocess
import tempfile
from datetime import datetime, timezone
from urllib.request import urlopen
from zipfile import ZipFile

from ..config import PROJECT_ROOT
from ..corpora import CORPORA, Corpus
from ..logging_config import setup_logging

logger = logging.getLogger(__name__)
REPOS_CACHE = PROJECT_ROOT / ".cache" / "repos"
MANIFEST_NAME = ".source.json"


def _safe_path(path: Path) -> Path:
    resolved = path.resolve()
    root = PROJECT_ROOT.resolve()
    if resolved == root or root not in resolved.parents:
        raise ValueError(f"Path outside project: {path}")
    return resolved


def _long_path(path: Path) -> str:
    resolved = str(_safe_path(path))
    if os.name == "nt" and not resolved.startswith("\\\\?\\"):
        return "\\\\?\\" + resolved
    return resolved


def _rmtree_force(path: Path) -> None:
    path = _safe_path(path)
    def on_error(func, name, _exc_info):
        os.chmod(name, stat.S_IWRITE)
        func(name)
    if path.exists():
        shutil.rmtree(_long_path(path), onerror=on_error)


def _git(*args: str) -> str:
    return subprocess.run(
        ["git", "-c", "core.longpaths=true", *args], check=True,
        capture_output=True, text=True, encoding="utf-8", errors="replace",
        timeout=1200,
    ).stdout.strip()


def _install(staged: Path, destination: Path) -> None:
    """Swap directories on the same volume; roll back if installation fails."""
    staged, destination = _safe_path(staged), _safe_path(destination)
    backup = _safe_path(destination.with_name(destination.name + ".previous"))
    if backup.exists():
        raise FileExistsError(f"Previous backup needs inspection: {backup}")
    destination.parent.mkdir(parents=True, exist_ok=True)
    if destination.exists():
        destination.rename(backup)
    try:
        staged.rename(destination)
    except BaseException:
        if backup.exists():
            backup.rename(destination)
        raise
    if backup.exists():
        _rmtree_force(backup)


def fetch_one(corpus: Corpus) -> None:
    if not corpus.is_remote:
        raise ValueError(f"No remote source: {corpus.name}")
    REPOS_CACHE.mkdir(parents=True, exist_ok=True)
    work = Path(tempfile.mkdtemp(prefix=corpus.name + "-", dir=REPOS_CACHE))
    staged = work / "staged"
    metadata = {"corpus": corpus.name, "version": corpus.source_version or "unversioned",
                "ref": corpus.source_branch or "", "subpath": corpus.source_subpath or ""}
    try:
        if corpus.source_archive:
            archive = work / "docs.zip"
            with urlopen(corpus.source_archive, timeout=120) as response, archive.open("wb") as out:
                shutil.copyfileobj(response, out)
            metadata.update(source_url=corpus.source_archive,
                            archive_sha256=hashlib.sha256(archive.read_bytes()).hexdigest())
            extracted = work / "extracted"
            with ZipFile(archive) as bundle:
                for member in bundle.infolist():
                    target = (extracted / member.filename).resolve()
                    if extracted.resolve() not in target.parents:
                        raise ValueError(f"Unsafe archive member: {member.filename}")
                bundle.extractall(extracted)
            roots = list(extracted.iterdir())
            source = roots[0] if len(roots) == 1 and roots[0].is_dir() else extracted
        else:
            repo = work / "repo"
            cmd = ["clone", "--depth=1", "--filter=blob:none", "--sparse", "--single-branch"]
            if corpus.source_branch:
                cmd += ["--branch", corpus.source_branch]
            _git(*cmd, corpus.source_repo, str(repo))
            if not corpus.source_subpath or corpus.source_subpath == ".":
                _git("-C", str(repo), "sparse-checkout", "disable")
            else:
                _git("-C", str(repo), "sparse-checkout", "set", corpus.source_subpath)
            source = repo / (corpus.source_subpath or "")
            metadata.update(source_url=corpus.source_repo,
                            commit=_git("-C", str(repo), "rev-parse", "HEAD"),
                            commit_date=_git("-C", str(repo), "show", "-s", "--format=%cI", "HEAD"))
        if not source.is_dir():
            raise FileNotFoundError(f"Missing documentation directory: {source}")
        # Sparse checkouts can contain links to files outside the downloaded tree.
        shutil.copytree(
            _long_path(source), _long_path(staged),
            ignore=shutil.ignore_patterns(".git"), ignore_dangling_symlinks=True,
        )
        files = sorted(p for p in staged.rglob("*") if p.is_file() and p.suffix in corpus.file_extensions)
        if not files:
            raise ValueError(f"No indexable files: {corpus.name}")
        digest = hashlib.sha256()
        for path in files:
            digest.update(path.relative_to(staged).as_posix().encode())
            digest.update(b"\0")
            digest.update(hashlib.sha256(path.read_bytes()).digest())
        metadata.update(fetched_at=datetime.now(timezone.utc).isoformat(),
                        file_count=len(files), content_sha256=digest.hexdigest())
        (staged / MANIFEST_NAME).write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
        _install(staged, corpus.local_path)
        logger.info("[%s] updated: %d files (%s)", corpus.name, len(files), metadata.get("commit", metadata["version"]))
    finally:
        _rmtree_force(work)


def list_corpora() -> None:
    for c in CORPORA.values():
        manifest = c.local_path / MANIFEST_NAME
        meta = json.loads(manifest.read_text(encoding="utf-8")) if manifest.exists() else {}
        print(f"{c.name:16} {'present' if c.local_path.exists() else 'absent':8} {meta.get('fetched_at', 'untracked')} {meta.get('commit', meta.get('version', ''))}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--corpus", action="append", choices=list(CORPORA))
    parser.add_argument("--list", action="store_true")
    args = parser.parse_args()
    setup_logging("INFO")
    if args.list:
        list_corpora()
        return
    targets = [CORPORA[name] for name in args.corpus] if args.corpus else [c for c in CORPORA.values() if c.is_remote]
    failed = []
    for c in targets:
        logger.info("[%s] downloading official documentation", c.name)
        try:
            fetch_one(c)
        except Exception as exc:
            detail = exc.stderr if isinstance(exc, subprocess.CalledProcessError) else str(exc)
            logger.error("[%s] FAILED: %s", c.name, detail)
            failed.append(c.name)
    if failed:
        logger.error("Failed corpora: %s", ", ".join(failed))
        raise SystemExit(1)
    logger.info("Updated all %d requested corpora", len(targets))


if __name__ == "__main__":
    main()
