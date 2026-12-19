import unittest
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace
from unittest.mock import Mock

import jwt
from fastapi import FastAPI
from fastapi.testclient import TestClient

from backend.examples import fastapi_login as demo
from backend.routes.ask import router
from backend.sandbox import run_python
from backend.tutorial import basic_fastapi_login


class LoginDemoTests(unittest.TestCase):
    def test_specific_constraints_are_preserved(self):
        for question in ("comment faire un login", "fais-moi un login", "how to implement a login system in Python"):
            self.assertTrue(basic_fastapi_login(question, ["fastapi"]))
        self.assertTrue(basic_fastapi_login("Créer un login avec FastAPI", None))
        for question in ("login avec PostgreSQL", "login Google", "login sans JWT", "login en Django"):
            self.assertFalse(basic_fastapi_login(question, ["fastapi"]))
        self.assertFalse(basic_fastapi_login("login", ["react"]))

    def test_rejects_invalid_sessions(self):
        future = datetime.now(timezone.utc) + timedelta(minutes=5)
        for claims in ({"sub": "alice", "exp": 1}, {"sub": "alice"},
                       {"exp": future}, {"sub": "unknown", "exp": future}):
            token = jwt.encode(claims, demo.signing_key, algorithm="HS256")
            self.assertEqual(demo.client.get("/me", headers={"Authorization": f"Bearer {token}"}).status_code, 401)
        self.assertEqual(demo.client.post("/token", data={"username": "unknown", "password": "wrong"}).status_code, 401)

    def test_streamed_example_runs_without_model(self):
        app = FastAPI()
        app.include_router(router)
        app.state.llm = SimpleNamespace(name="unused")
        app.state.rag = Mock()
        app.state.rag.retrieve.return_value = []
        response = TestClient(app).post("/api/ask", json={
            "question": "comment faire un login", "corpora": ["fastapi"], "intent": "code",
        })
        self.assertIn("event: done", response.text)
        code = response.text.split("```python", 1)[1].split("```", 1)[0].replace("\\n", "\n")
        result = run_python(code)
        self.assertEqual(result.exit_code, 0, result.stderr)
        self.assertIn("refus vérifiés", result.stdout)
