"""Rebuild the complete index safely, reusing verified unchanged embeddings.

The previous collection is retained as a backup after publication.
Run after fetch_docs: python -m backend.scripts.refresh_index
"""
from __future__ import annotations

import hashlib
import json
import logging
from collections import Counter
from datetime import datetime, timezone

import chromadb
import numpy as np
from sentence_transformers import SentenceTransformer

from ..chunker import chunk_corpus
from ..config import settings, PROJECT_ROOT
from ..corpora import CORPORA, get_active_corpora
from ..logging_config import setup_logging

logger = logging.getLogger(__name__)


def main() -> None:
    setup_logging('INFO')
    expected = {c.name for c in CORPORA.values() if c.is_remote}
    for name in expected:
        if not (CORPORA[name].local_path / '.source.json').is_file():
            raise RuntimeError(f'Missing source manifest: {name}; run fetch_docs first')
    client = chromadb.PersistentClient(path=str(settings.chroma_dir))
    old = client.get_collection(settings.collection_name, embedding_function=None)
    logger.info('Loading embedding model %s from local cache', settings.embedding_model)
    model = SentenceTransformer(settings.embedding_model, local_files_only=True)
    # Old indexes did not record the model. Verify numerical compatibility first.
    sample = old.get(limit=12, include=['documents', 'embeddings'])
    encoded = model.encode(sample['documents'], normalize_embeddings=True, convert_to_numpy=True)
    reuse = (encoded.shape == np.asarray(sample['embeddings']).shape and
             np.allclose(encoded, sample['embeddings'], atol=1e-4, rtol=1e-3))
    logger.info('Embedding compatibility verified: %s', reuse)
    cache = {}
    if reuse:
        for offset in range(0, old.count(), 2000):
            data = old.get(limit=2000, offset=offset, include=['documents', 'embeddings'])
            for text, vector in zip(data['documents'], data['embeddings']):
                cache[hashlib.sha256(text.encode()).digest()] = vector
        logger.info('Cached %d unique embeddings', len(cache))
    stamp = datetime.now(timezone.utc).strftime('%Y%m%d_%H%M%S')
    staged_name = settings.collection_name + '_refresh_' + stamp
    backup_name = settings.collection_name + '_backup_' + stamp
    staged = client.create_collection(staged_name, embedding_function=None,
                                     metadata={'hnsw:space': 'cosine', 'embedding_model': settings.embedding_model,
                                               'indexed_at': datetime.now(timezone.utc).isoformat()})
    counts = Counter()
    reused = fresh = 0
    for corpus in get_active_corpora():
        chunks = list(chunk_corpus(corpus))
        if not chunks:
            raise RuntimeError(f'Empty corpus: {corpus.name}; old index kept intact')
        for start in range(0, len(chunks), 128):
            batch = chunks[start:start+128]
            vectors = [cache.get(hashlib.sha256(c.text.encode()).digest()) for c in batch]
            missing = [i for i, v in enumerate(vectors) if v is None]
            if missing:
                new = model.encode([batch[i].text for i in missing], batch_size=64,
                                   normalize_embeddings=True, convert_to_numpy=True, show_progress_bar=False)
                for i, vector in zip(missing, new):
                    vectors[i] = vector
            fresh += len(missing)
            reused += len(batch) - len(missing)
            staged.add(ids=[c.id for c in batch], documents=[c.text for c in batch],
                       metadatas=[c.metadata for c in batch], embeddings=np.asarray(vectors).tolist())
            counts[corpus.name] += len(batch)
            if start % 2048 == 0:
                logger.info('[%s] %d/%d chunks; reused=%d new=%d', corpus.name,
                            counts[corpus.name], len(chunks), reused, fresh)
        logger.info('[%s] complete: %d chunks', corpus.name, counts[corpus.name])
    if not expected.issubset(counts) or staged.count() != sum(counts.values()):
        raise RuntimeError('Index validation failed; old index kept intact')
    for corpus in expected:
        result = staged.get(where={'corpus': corpus}, limit=1, include=['metadatas'])
        if not result['ids'] or 'source_fetched_at' not in result['metadatas'][0]:
            raise RuntimeError(f'Provenance validation failed: {corpus}')
    old.modify(name=backup_name)
    try:
        staged.modify(name=settings.collection_name)
    except BaseException:
        old.modify(name=settings.collection_name)
        raise
    report = {'indexed_at': datetime.now(timezone.utc).isoformat(),
              'collection': settings.collection_name, 'backup_collection': backup_name,
              'embedding_model': settings.embedding_model, 'reused_chunks': reused,
              'new_embeddings': fresh, 'total_chunks': sum(counts.values()), 'corpora': dict(counts)}
    (PROJECT_ROOT / 'docs-sources' / 'index-refresh.json').write_text(
        json.dumps(report, indent=2) + '\n', encoding='utf-8')
    logger.info('Published %d chunks; backup=%s; reused=%d new=%d', sum(counts.values()), backup_name, reused, fresh)


if __name__ == '__main__':
    main()
