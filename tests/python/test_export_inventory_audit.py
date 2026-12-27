import json
import tempfile
import unittest
from pathlib import Path

from scripts.independent_product_audit import audit_export_inventory, sha


class ExportInventoryAuditTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "scripts").mkdir()
        (self.root / "config").mkdir()
        self.writer = self.root / "scripts/local.mjs"
        self.writer.write_text("fs.writeFileSync('out', 'data');\n", encoding="utf-8")
        self.register = self.root / "config/phase-eh-export-register.json"
        self.row = {"path": "scripts/local.mjs", "sha256": sha(self.writer.read_bytes()), "assessment": "static",
                    "signals": {"scope": False, "privacy": False, "approval": False},
                    "findings": ["SCOPE_BINDING_UNCONFIRMED", "PRIVACY_REVIEW_REQUIRED",
                                 "APPROVAL_BINDING_UNCONFIRMED"],
                    "disposition": "internal-review-required"}
        self.write_register([self.row])

    def write_register(self, rows):
        self.register.write_text(json.dumps(rows), encoding="utf-8")

    def test_inventory_is_static_and_not_a_runtime_certificate(self):
        self.assertEqual(audit_export_inventory(self.root),
                         {"candidates": 1, "guardedPathReviews": 0, "remainingPathReviews": 1})

    def test_changed_source_and_false_signals_are_rejected(self):
        self.writer.write_text("fs.writeFileSync('out', scope);\n", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "EXPORT_INVENTORY_ROW"):
            audit_export_inventory(self.root)
        self.row["sha256"] = sha(self.writer.read_bytes())
        self.write_register([self.row])
        with self.assertRaisesRegex(ValueError, "EXPORT_INVENTORY_ROW"):
            audit_export_inventory(self.root)

    def test_unregistered_writer_and_duplicate_rows_are_rejected(self):
        (self.root / "scripts/new.mjs").write_text("fs.writeFileSync('out', 'data');", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "EXPORT_INVENTORY_PATHS"):
            audit_export_inventory(self.root)
        (self.root / "scripts/new.mjs").unlink()
        self.write_register([self.row, self.row])
        with self.assertRaisesRegex(ValueError, "EXPORT_DUPLICATE"):
            audit_export_inventory(self.root)


if __name__ == "__main__":
    unittest.main()
