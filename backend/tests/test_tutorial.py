import unittest

from backend.tutorial import python_tutorial


class TutorialTests(unittest.TestCase):
    def test_simple_loop_targets_control_flow(self):
        query, source = python_tutorial("comment faire une boucle", ["python"])
        self.assertIn("range", query)
        self.assertEqual(source, "tutorial/controlflow.txt")
        self.assertEqual(python_tutorial("Comment faire une boucle en Python ?", None)[1], source)

    def test_while_targets_first_steps(self):
        self.assertEqual(python_tutorial("une boucle while", ["python"])[1],
                         "tutorial/introduction.txt")

    def test_preserves_followups_and_specialized_questions(self):
        for text in ("comment faire une boucle d’événements", "dans cette boucle",
                     "comment faire une boucle avec asyncio", "et avec FastAPI ?"):
            self.assertIsNone(python_tutorial(text, ["python"]))
        for corpora in (None, ["javascript"], ["python", "javascript"]):
            self.assertIsNone(python_tutorial("comment faire une boucle", corpora))
