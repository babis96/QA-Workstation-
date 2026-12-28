import copy
import json
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from lib.product_traceability import build, serialize, verify_candidate


class ProductTraceabilityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.baseline = json.loads((ROOT / "config/product-baseline.json").read_text())

    def test_pinned_candidate_and_generated_file(self):
        actual = build(self.baseline)
        self.assertEqual(len(actual["requirements"]), 200)
        self.assertEqual(len(actual["cases"]), 121)
        self.assertTrue(all(r["planningMappings"] for r in actual["requirements"]))
        self.assertTrue(all(c["executionStatus"] == "UNVERIFIED" for c in actual["cases"]))
        self.assertEqual(serialize(actual), (ROOT / "config/product-traceability.json").read_text())

    def test_wrong_parent_and_tree_are_rejected(self):
        for key in ("parent", "tree"):
            candidate = copy.deepcopy(self.baseline["candidate"])
            candidate[key] = "0" * 40
            with self.assertRaisesRegex(ValueError, "MISMATCH"):
                verify_candidate(candidate)

    def test_duplicate_catalog_is_rejected(self):
        from lib import product_traceability as module
        original = module.blob
        def damaged(commit, path):
            content = original(commit, path)
            if path == "lib/ecja-catalog.json":
                value = json.loads(content)
                value["cases"][1]["id"] = value["cases"][0]["id"]
                return json.dumps(value)
            return content
        with patch.object(module, "blob", side_effect=damaged):
            with self.assertRaisesRegex(ValueError, "CATALOG_MISMATCH"):
                build(self.baseline)

    def test_duplicate_specification_is_rejected(self):
        from lib import product_traceability as module
        original = module.blob
        def damaged(commit, path):
            content = original(commit, path)
            if path == "lib/ecja-specifications.json":
                value = json.loads(content)
                value["tables"][0][1]["id"] = value["tables"][0][0]["id"]
                return json.dumps(value)
            return content
        with patch.object(module, "blob", side_effect=damaged):
            with self.assertRaisesRegex(ValueError, "SPECIFICATION_IDS_MISMATCH"):
                build(self.baseline)

    def test_legacy_namespaces_are_distinct(self):
        actual = build(self.baseline)
        keys = actual["legacyReferences"]
        self.assertTrue(any("::TB-015" in key for key in keys))
        self.assertTrue(any("::REPORT-TB-001" in key for key in keys))
        self.assertTrue(any("::CP-102" in key for key in keys))
        self.assertTrue(any("::L01" in key for key in keys))


if __name__ == "__main__":
    unittest.main()
