import unittest

from pydantic import ValidationError

from backend.prompts import INTENT_PROMPTS, SYSTEM_PROMPT, build_messages
from backend.routes.ask import AskRequest


class IntentTests(unittest.TestCase):
    def test_default_keeps_base_prompt(self):
        request = AskRequest(question="Que fait len ?")
        self.assertIsNone(request.intent)
        self.assertEqual(build_messages(request.question, [])[0]["content"], SYSTEM_PROMPT)

    def test_formats_preserve_history_and_question(self):
        self.assertEqual(set(INTENT_PROMPTS), {"code", "explain", "short"})
        question = "Comment trier une liste ?"
        history = [{"role": "user", "content": "En Python"}]
        baseline = build_messages(question, [], history=history)
        for mode, instruction in INTENT_PROMPTS.items():
            with self.subTest(mode=mode):
                request = AskRequest(question=question, intent=mode)
                messages = build_messages(question, [], history=history, intent=request.intent)
                self.assertIn(instruction, messages[0]["content"])
                self.assertEqual(messages[1:-1], baseline[1:-1])
                self.assertTrue(messages[-1]["content"].startswith(baseline[-1]["content"]))
                if mode == "code":
                    self.assertIn("UNE seule solution", messages[-1]["content"])

    def test_unknown_format_is_rejected(self):
        with self.assertRaises(ValidationError):
            AskRequest(question="Test", intent="unknown")
