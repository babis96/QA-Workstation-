import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("qa_verification_handoff", ROOT / "scripts/qa-verification-handoff.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class VerificationHandoffTests(unittest.TestCase):
    def test_literal_references_are_sorted_and_do_not_claim_coverage(self):
        actual = module.literal_references(["alpha", "missing", "alpha"],
                                           {"b.test.mjs": "alpha", "a.test.mjs": "alpha"})
        self.assertEqual(actual, {"alpha": ["a.test.mjs", "b.test.mjs"], "missing": []})

    def test_real_review_inputs_are_structurally_valid(self):
        report = module.make_report(ROOT)
        self.assertEqual(report["summary"], {"structurallyValid": 14, "gates": 14})
        self.assertEqual(len({gate["id"] for gate in report["gates"]}), 14)
        self.assertTrue(report["artifactSha256"])
        self.assertIn("Independent verification is required", report["scope"])

    def test_saved_report_matches_current_inputs(self):
        import json
        saved = json.loads((ROOT / ".backlog/verification-handoff.json").read_text())
        self.assertEqual(saved, module.make_report(ROOT))


if __name__ == "__main__":
    unittest.main()
