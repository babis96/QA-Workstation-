import copy
import importlib.util
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("audit_ecja_reuse", ROOT / "scripts/audit_ecja_reuse.py")
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)


class ReuseAuditTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.document = json.loads((ROOT / "config/product-ecja-reuse.json").read_text())

    def test_complete_inventory_and_render(self):
        counts = audit.validate(self.document)
        self.assertEqual(sum(counts.values()), 121)
        self.assertEqual(counts["local-case"], 19)
        self.assertEqual((ROOT / "docs/ecja-code-reuse.md").read_text(), audit.render(self.document))

    def test_missing_duplicate_and_wrong_case(self):
        for mutation in ("missing", "duplicate", "title"):
            doc = copy.deepcopy(self.document)
            if mutation == "missing":
                doc["cases"].pop()
            elif mutation == "duplicate":
                doc["cases"][1] = doc["cases"][0]
            else:
                doc["cases"][0]["title"] = "different"
            with self.assertRaises(ValueError):
                audit.validate(doc)

    def test_stale_source_and_anchor_are_rejected(self):
        doc = copy.deepcopy(self.document)
        revised = {entry["path"] for entry in doc["sourceRevisions"]}
        key = next(path for path in doc["sourceHashes"] if path not in revised)
        doc["sourceHashes"][key] = "0" * 64
        with self.assertRaisesRegex(ValueError, "SOURCE_HASH"):
            audit.validate(doc)
        doc = copy.deepcopy(self.document)
        next(iter(doc["components"].values()))["anchor"] = "missing symbol"
        with self.assertRaisesRegex(ValueError, "COMPONENT_ANCHOR"):
            audit.validate(doc)

    def test_source_revision_rejects_wrong_history_and_current_hash(self):
        for key, value, reason in (
            ("previousSha256", "f" * 64, "SOURCE_REVISION_PREVIOUS_HASH"),
            ("sha256", "e" * 64, "SOURCE_REVISION_CURRENT_HASH"),
            ("baseCommit", "a" * 40, "SOURCE_REVISION_HISTORY"),
        ):
            doc = copy.deepcopy(self.document)
            doc["sourceRevisions"][0][key] = value
            with self.assertRaisesRegex(ValueError, reason):
                audit.validate(doc)

    def test_false_local_coverage_and_unknown_components_are_rejected(self):
        doc = copy.deepcopy(self.document)
        doc["cases"][0]["disposition"] = "local-case"
        with self.assertRaisesRegex(ValueError, "CASE_DISPOSITION"):
            audit.validate(doc)
        doc = copy.deepcopy(self.document)
        doc["cases"][0]["components"].append("unknown")
        with self.assertRaisesRegex(ValueError, "CASE_REVIEW"):
            audit.validate(doc)


if __name__ == "__main__":
    unittest.main()
