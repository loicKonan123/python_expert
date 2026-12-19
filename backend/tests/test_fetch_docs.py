import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from zipfile import ZipFile

from backend.corpora import Corpus
from backend.scripts import fetch_docs
from backend.chunker import chunk_file, _source_metadata


class RefreshTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        self.patches = [patch.object(fetch_docs, 'PROJECT_ROOT', self.root),
                        patch.object(fetch_docs, 'REPOS_CACHE', self.root / 'cache')]
        for p in self.patches:
            p.start()
        self.corpus = Corpus('example', 'Example', self.root / 'docs', 'markdown', ('.md',),
                             source_archive='https://example.invalid/docs.zip', source_version='1.0')
        self.corpus.local_path.mkdir()
        (self.corpus.local_path / 'old.md').write_text('old source')

    def tearDown(self):
        for p in reversed(self.patches):
            p.stop()
        _source_metadata.cache_clear()
        self.temp.cleanup()

    def archive(self, filename, text):
        result = io.BytesIO()
        with ZipFile(result, 'w') as z:
            z.writestr(filename, text)
        result.seek(0)
        return result

    def test_success_replaces_and_tracks_source(self):
        with patch.object(fetch_docs, 'urlopen', return_value=self.archive('docs/new.md', '# New\n\n' + 'documentation ' * 50)):
            fetch_docs.fetch_one(self.corpus)
        self.assertFalse((self.corpus.local_path / 'old.md').exists())
        meta = json.loads((self.corpus.local_path / '.source.json').read_text())
        self.assertEqual(meta['file_count'], 1)
        self.assertEqual(meta['version'], '1.0')
        chunks = chunk_file(self.corpus.local_path / 'new.md', self.corpus)
        self.assertTrue(chunks)
        self.assertEqual(chunks[0].metadata['source_fetched_at'], meta['fetched_at'])

    def test_invalid_archive_preserves_old_docs(self):
        with patch.object(fetch_docs, 'urlopen', return_value=self.archive('../escape.md', 'bad')):
            with self.assertRaises(ValueError):
                fetch_docs.fetch_one(self.corpus)
        self.assertEqual((self.corpus.local_path / 'old.md').read_text(), 'old source')
        self.assertFalse((self.root / 'escape.md').exists())

    def test_repository_root_includes_nested_lessons(self):
        corpus = Corpus('course', 'Course', self.root / 'course', 'markdown', ('.md',),
                        source_repo='https://example.invalid/course.git', source_subpath='.')
        def git(*args):
            if args[0] == 'clone':
                repo = Path(args[-1])
                repo.mkdir()
                (repo / 'README.md').write_text('# Course')
                try:
                    (repo / 'notebooks.md').symlink_to('../missing.md')
                except OSError:
                    pass  # Windows may require special privileges for symlinks.
            elif args[2:] == ('sparse-checkout', 'disable'):
                lesson = Path(args[1]) / 'lessons' / 'api'
                lesson.mkdir(parents=True)
                (lesson / 'README.md').write_text('# API\n\n' + 'An API exposes functionality. ' * 20)
            return 'test-commit'
        with patch.object(fetch_docs, '_git', side_effect=git):
            fetch_docs.fetch_one(corpus)
        self.assertTrue((corpus.local_path / 'lessons/api/README.md').is_file())
        self.assertFalse((corpus.local_path / 'notebooks.md').is_symlink())
        metadata = json.loads((corpus.local_path / '.source.json').read_text())
        self.assertEqual(metadata['file_count'], 2)

    def test_empty_corpus_preserves_old_docs(self):
        with patch.object(fetch_docs, 'urlopen', return_value=self.archive('docs/image.png', 'not documentation')):
            with self.assertRaises(ValueError):
                fetch_docs.fetch_one(self.corpus)
        self.assertTrue((self.corpus.local_path / 'old.md').exists())

    def test_failed_swap_rolls_back(self):
        staged = self.root / 'staged'
        staged.mkdir()
        original = Path.rename
        def rename(path, target):
            if path == fetch_docs._safe_path(staged):
                raise OSError('simulated failure')
            return original(path, target)
        with patch.object(Path, 'rename', rename):
            with self.assertRaises(OSError):
                fetch_docs._install(staged, self.corpus.local_path)
        self.assertTrue((self.corpus.local_path / 'old.md').exists())

    def test_removes_deep_windows_paths(self):
        base = self.root / 'deep'
        long_base = Path(fetch_docs._long_path(base))
        nested = long_base
        for i in range(8):
            nested = nested / ('long_directory_name_' + str(i) * 20)
        nested.mkdir(parents=True)
        (nested / 'example.txt').write_text('temporary data')
        fetch_docs._rmtree_force(base)
        self.assertFalse(long_base.exists())

    def test_refuses_deletion_outside_workspace(self):
        with self.assertRaises(ValueError):
            fetch_docs._rmtree_force(self.root.parent)


if __name__ == '__main__':
    unittest.main()
