import json
from pathlib import Path
from types import SimpleNamespace
import tempfile
import unittest
from unittest.mock import patch

import chromadb
import numpy as np

from backend.chunker import chunk_corpus, _source_metadata
from backend.corpora import Corpus
from backend.scripts import refresh_index


class FakeModel:
    def encode(self, texts, **kwargs):
        return np.array([[1.0, 0.0, 0.0] for _ in texts])


class IndexRefreshTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        self.docs = self.root / 'docs-sources' / 'example'
        self.docs.mkdir(parents=True)
        (self.docs / '.source.json').write_text(json.dumps({'fetched_at': '2026-11-22T00:00:00Z', 'version': '1'}))
        (self.docs / 'guide.md').write_text('# Guide\n\n' + 'A useful documentation example. ' * 20)
        self.corpus = Corpus('example', 'Example', self.docs, 'markdown', ('.md',), source_repo='https://example.invalid/repo')
        self.settings = SimpleNamespace(chroma_dir=self.root / 'db', collection_name='test_docs', embedding_model='fake')
        self.client = chromadb.PersistentClient(path=str(self.settings.chroma_dir))
        self.old = self.client.create_collection('test_docs', embedding_function=None)
        self.chunks = list(chunk_corpus(self.corpus))
        self.old.add(ids=[c.id for c in self.chunks], documents=[c.text for c in self.chunks],
                     metadatas=[c.metadata for c in self.chunks], embeddings=[[1., 0., 0.] for _ in self.chunks])
        self.patches = [patch.object(refresh_index, 'settings', self.settings),
                        patch.object(refresh_index, 'PROJECT_ROOT', self.root),
                        patch.object(refresh_index, 'CORPORA', {'example': self.corpus}),
                        patch.object(refresh_index, 'get_active_corpora', return_value=[self.corpus]),
                        patch.object(refresh_index, 'SentenceTransformer', return_value=FakeModel())]
        for p in self.patches:
            p.start()

    def tearDown(self):
        for p in reversed(self.patches):
            p.stop()
        _source_metadata.cache_clear()
        # Chroma keeps Windows file handles; delete collections, then release system.
        for c in self.client.list_collections():
            self.client.delete_collection(c.name)
        self.client._system.stop()
        from chromadb.api.client import SharedSystemClient
        SharedSystemClient.clear_system_cache()
        self.temp.cleanup()

    def test_publishes_complete_index_and_keeps_backup(self):
        old_id = self.old.id
        refresh_index.main()
        current = self.client.get_collection('test_docs')
        self.assertNotEqual(current.id, old_id)
        self.assertEqual(current.count(), len(self.chunks))
        report = json.loads((self.root / 'docs-sources/index-refresh.json').read_text())
        self.assertEqual(report['reused_chunks'], len(self.chunks))
        self.assertEqual(self.client.get_collection(report['backup_collection']).id, old_id)

    def test_publication_failure_restores_original_name(self):
        from chromadb.api.models.Collection import Collection
        original = Collection.modify
        def modify(collection, *args, **kwargs):
            if '_refresh_' in collection.name and kwargs.get('name') == 'test_docs':
                raise RuntimeError('publication failure')
            return original(collection, *args, **kwargs)
        with patch.object(Collection, 'modify', modify):
            with self.assertRaises(RuntimeError):
                refresh_index.main()
        self.assertEqual(self.client.get_collection('test_docs').id, self.old.id)

    def test_incompatible_embeddings_are_recomputed(self):
        class DifferentModel:
            def encode(self, texts, **kwargs):
                return np.array([[0., 1., 0.] for _ in texts])
        with patch.object(refresh_index, 'SentenceTransformer', return_value=DifferentModel()):
            refresh_index.main()
        report = json.loads((self.root / 'docs-sources/index-refresh.json').read_text())
        self.assertEqual(report['reused_chunks'], 0)
        self.assertEqual(report['new_embeddings'], len(self.chunks))
        result = self.client.get_collection('test_docs').get(include=['embeddings'])
        np.testing.assert_allclose(result['embeddings'], [[0., 1., 0.] for _ in self.chunks])

    def test_failure_before_publication_preserves_old_index(self):
        with patch.object(refresh_index, 'chunk_corpus', side_effect=RuntimeError('simulated failure')):
            with self.assertRaises(RuntimeError):
                refresh_index.main()
        self.assertEqual(self.client.get_collection('test_docs').id, self.old.id)
        self.assertEqual(self.old.count(), len(self.chunks))


if __name__ == '__main__':
    unittest.main()
