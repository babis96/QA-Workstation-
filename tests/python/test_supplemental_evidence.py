import copy
import json
import unittest
from pathlib import Path
from unittest.mock import patch
from lib import executed_test_evidence as evidence

ROOT = Path(__file__).resolve().parents[2]


class SupplementalEvidenceTests(unittest.TestCase):
    def setUp(self):
        manifest = json.loads((ROOT / "config/product-scoped-gates.json").read_text())
        self.manifest = manifest
        # The gate runner supplies actual TAP names. These unit tests exercise
        # rejection of missing or changed names without launching browsers.
        self.reports = [{"file": s["file"], "names": list(s["requiredNames"])}
                        for s in manifest["suites"]]

    def test_scoped_bindings_match_reviewed_sources(self):
        result = evidence.audit_supplemental_bindings(ROOT, self.manifest, self.reports)
        self.assertEqual(result["requirements"], 32)
        self.assertEqual(result["bindings"], 32)

    def test_missing_executed_name_fails_closed(self):
        reports = copy.deepcopy(self.reports)
        report = next(r for r in reports if r["file"] == "tests/qbe-product-evidence-bindings.test.cjs")
        report["names"].pop()
        with self.assertRaisesRegex(ValueError, "EVIDENCE_TEST_NOT_EXECUTED"):
            evidence.audit_supplemental_bindings(ROOT, self.manifest, reports)

    def test_changed_review_artifact_fails_closed(self):
        original = evidence.read_json
        def altered(file):
            data = original(file)
            if file.name == "product-supplemental-test-evidence.json":
                data["rows"][0]["artifact"] = "lib/qbe-offer-draft.cjs"
            return data
        with patch.object(evidence, "read_json", side_effect=altered):
            with self.assertRaisesRegex(ValueError, "EVIDENCE_REVIEW_ARTIFACT"):
                evidence.audit_supplemental_bindings(ROOT, self.manifest, self.reports)


if __name__ == "__main__":
    unittest.main()
