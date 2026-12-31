import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
SPEC = importlib.util.spec_from_file_location("review", ROOT / "scripts/qa-first-client-review.py")
review = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(review)

class FirstClientReviewTests(unittest.TestCase):
    def test_batch_hash_binds_revision_and_evidence(self):
        value = {"task": {"revision": 2, "checks": [{"pass": True}]}}
        original = review.batch_digest(value)
        value["task"]["revision"] = 3
        self.assertNotEqual(original, review.batch_digest(value))
        value["task"]["revision"] = 2
        value["task"]["checks"][0]["pass"] = False
        self.assertNotEqual(original, review.batch_digest(value))

    def test_review_never_exposes_lease_tokens_or_signs(self):
        report = review.snapshot(ROOT, ["QA-0501", "QA-0504"])
        text = review.render(report)
        self.assertNotIn('"token"', text)
        self.assertFalse(next(t for t in report["tasks"] if t["id"] == "QA-0501")["readyForReview"])
        self.assertEqual(len(report["batchSha256"]), 64)

    def test_duplicate_and_unknown_ids_rejected(self):
        with self.assertRaises(ValueError):
            review.snapshot(ROOT, ["QA-0501", "QA-0501"])
        with self.assertRaises(ValueError):
            review.snapshot(ROOT, ["QA-9999"])
