from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".backlog"))
from prompter import feedback


def attempt(i="a1"):
    return dict(attempt_id=i, task_id="QA-1234", spec_hash="a"*64, package_hash="b"*64,
                profile_version="p1", template_version="t1", task_class="code", tool_mode="local",
                risk="medium", language="en", split="heldout", variant="baseline", retry=0,
                category="submitted", estimated_input=10, reserved_output=10, actual_input=None,
                actual_output=None, cached_input=None, latency_ms=None)


class FeedbackTests(unittest.TestCase):
    def test_usage_accounting(self):
        a = dict(attempt(), actual_input=10, actual_output=5, verdict="verified_success")
        b = dict(attempt("a2"), retry=1, actual_input=7, actual_output=3, verdict="verified_failure")
        self.assertEqual(feedback.usage_summary([a,b])["tokens_per_verified_success"], 25)
        self.assertIsNone(feedback.usage_summary([a, attempt("a3")])["tokens_per_verified_success"])

    def test_feedback_redaction(self):
        with tempfile.TemporaryDirectory() as d:
            store = feedback.FeedbackStore(Path(d) / "feedback.sqlite")
            try:
                with self.assertRaisesRegex(ValueError, "FIELDS"):
                    store.record(dict(attempt(), raw_prompt="private"))
                self.assertTrue(store.record(attempt()))
                self.assertFalse(store.record(attempt()))
                with self.assertRaisesRegex(ValueError, "CONFLICT"):
                    store.record(dict(attempt(), retry=1))
                with self.assertRaisesRegex(ValueError, "NOT_VERIFIED"):
                    store.record_verdict("a1", "verified_success", "c"*64, lambda *args: False)
                self.assertEqual(store.records()[0]["verdict"], "pending")
                store.record_verdict("a1", "verified_success", "c"*64, lambda *args: True)
                self.assertEqual(store.records()[0]["verdict"], "verified_success")
            finally:
                store.close()
