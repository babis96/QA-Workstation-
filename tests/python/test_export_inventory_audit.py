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
        review = {"version": 1, "routes": [
            {"id": f"OUT-{i:03d}", "path": row["path"], "sha256": row["sha256"],
             "status": "bounded", "test": {"path": "tests/fixture.test.mjs", "name": "fixture"}}
            for i, row in enumerate(rows, 1)], "additional": [], "support": []}
        (self.root / "config/legacy-output-review.json").write_text(json.dumps(review), encoding="utf-8")

    def test_inventory_is_static_and_not_a_runtime_certificate(self):
        self.assertEqual(audit_export_inventory(self.root),
                         {"candidates": 1, "guardedPathReviews": 0, "remainingPathReviews": 1,
                          "scopedReviewPaths": 1, "supportPaths": 0,
                          "scope": "Scoped bindings do not establish production approval."})

    def test_changed_review_binding_is_rejected(self):
        path = self.root / "config/legacy-output-review.json"
        review = json.loads(path.read_text(encoding="utf-8"))
        review["routes"][0]["sha256"] = "0" * 64
        path.write_text(json.dumps(review), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "OUTPUT_REVIEW_HASH"):
            audit_export_inventory(self.root)

    def test_changed_source_and_false_signals_are_rejected(self):
        self.writer.write_text("fs.writeFileSync('out', scope);\n", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "EXPORT_INVENTORY_ROW"):
            audit_export_inventory(self.root)
        self.row["sha256"] = sha(self.writer.read_bytes())
        self.write_register([self.row])
        with self.assertRaisesRegex(ValueError, "EXPORT_INVENTORY_ROW"):
            audit_export_inventory(self.root)

    def test_delegated_private_record_writer_is_inventoried(self):
        delegated = self.root / "scripts/delegated.mjs"
        delegated.write_text(
            "import {writePrivateJson} from '../lib/private-record-store.mjs';\n"
            "privatePath.assertPrivatePath(out); writePrivateJson(out, {tenantId});\n",
            encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "EXPORT_INVENTORY_PATHS"):
            audit_export_inventory(self.root)
        row = {"path": "scripts/delegated.mjs", "sha256": sha(delegated.read_bytes()),
               "assessment": "static", "signals": {"scope": True, "privacy": True, "approval": False},
               "findings": ["APPROVAL_BINDING_UNCONFIRMED"], "disposition": "internal-review-required"}
        self.write_register([self.row, row])
        self.assertEqual(audit_export_inventory(self.root)["candidates"], 2)

    def test_unregistered_writer_and_duplicate_rows_are_rejected(self):
        (self.root / "scripts/new.mjs").write_text("fs.writeFileSync('out', 'data');", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "EXPORT_INVENTORY_PATHS"):
            audit_export_inventory(self.root)
        (self.root / "scripts/new.mjs").unlink()
        self.write_register([self.row, self.row])
        with self.assertRaisesRegex(ValueError, "EXPORT_DUPLICATE"):
            audit_export_inventory(self.root)


    def test_retest_named_writer_is_inventoried(self):
        directory = self.root / "lib"
        directory.mkdir()
        writer = directory / "competitive-retest.mjs"
        writer.write_text("fs.writeFileSync('out', {tenantId});\n", encoding="utf-8")
        (directory / "competitive-retest.test.mjs").write_text(
            "fs.writeFileSync('test', 'data');\n", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "EXPORT_INVENTORY_PATHS"):
            audit_export_inventory(self.root)
        row = {"path": "lib/competitive-retest.mjs", "sha256": sha(writer.read_bytes()),
               "assessment": "static", "signals": {"scope": True, "privacy": False, "approval": False},
               "findings": ["PRIVACY_REVIEW_REQUIRED", "APPROVAL_BINDING_UNCONFIRMED"],
               "disposition": "internal-review-required"}
        self.write_register([self.row, row])
        self.assertEqual(audit_export_inventory(self.root)["candidates"], 2)

    def test_current_inventory_requires_explicit_review_of_changed_writers(self):
        config = self.root / "config"
        self.writer.write_text("fs.writeFileSync('out', tenantId);\n", encoding="utf-8")
        changed = dict(self.row, sha256=sha(self.writer.read_bytes()),
                       signals={"scope": True, "privacy": False, "approval": False},
                       findings=["PRIVACY_REVIEW_REQUIRED", "APPROVAL_BINDING_UNCONFIRMED"])
        (config / "first-client-export-inventory.json").write_text(json.dumps([changed]), encoding="utf-8")
        overlay = config / "first-client-export-reviews.json"
        overlay.write_text(json.dumps({"version": 1, "paths": []}), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "CURRENT_EXPORT_REVIEW_INCOMPLETE"):
            audit_export_inventory(self.root)
        item = {"path": changed["path"], "sha256": changed["sha256"],
                "status": "review-required", "reason": "Changed output needs independent review."}
        overlay.write_text(json.dumps({"version": 1, "paths": [item]}), encoding="utf-8")
        result = audit_export_inventory(self.root)
        self.assertEqual(result["pendingPathReviews"], ["scripts/local.mjs"])
        self.assertEqual(result["scopedReviewPaths"], 0)
        item["status"] = "approved"
        overlay.write_text(json.dumps({"version": 1, "paths": [item]}), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "CURRENT_EXPORT_REVIEW_INVALID"):
            audit_export_inventory(self.root)
        test = self.root / "tests/fixture.test.mjs"
        test.parent.mkdir()
        test.write_text("test('scoped observation', () => {});", encoding="utf-8")
        item.update(status="scoped-review", test={"path": "tests/fixture.test.mjs",
                    "name": "scoped observation", "sha256": sha(test.read_bytes())})
        overlay.write_text(json.dumps({"version": 1, "paths": [item]}), encoding="utf-8")
        result = audit_export_inventory(self.root)
        self.assertEqual(result["pendingPathReviews"], [])
        self.assertEqual(result["scopedReviewCandidates"], ["scripts/local.mjs"])
        test.write_text("test('different', () => {});", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "CURRENT_EXPORT_TEST_CHANGED"):
            audit_export_inventory(self.root)

    def test_scoped_execution_and_legacy_bindings_are_checked(self):
        config = self.root / "config"
        self.writer.write_text("fs.writeFileSync('out', tenantId);\n", encoding="utf-8")
        changed = dict(self.row, sha256=sha(self.writer.read_bytes()),
                       signals={"scope": True, "privacy": False, "approval": False},
                       findings=["PRIVACY_REVIEW_REQUIRED", "APPROVAL_BINDING_UNCONFIRMED"])
        (config / "first-client-export-inventory.json").write_text(json.dumps([changed]), encoding="utf-8")
        (config / "first-client-output-revalidation.json").write_text(
            json.dumps({"overrides": [], "new_routes": []}), encoding="utf-8")
        test = self.root / "tests/fixture.test.mjs"
        test.parent.mkdir()
        test.write_text("test('scoped observation', () => {});", encoding="utf-8")
        item = {"path": changed["path"], "sha256": changed["sha256"],
                "status": "scoped-review", "reason": "Limited synthetic witness.",
                "test": {"path": "tests/fixture.test.mjs", "name": "scoped observation",
                         "sha256": sha(test.read_bytes())},
                "reviewId": "CURRENT-OUT-001", "executionWitness": {"kind": "function", "name": "observe"}}
        overlay = config / "first-client-export-reviews.json"

        def save():
            overlay.write_text(json.dumps({"version": 1, "paths": [item]}), encoding="utf-8")

        save()
        self.assertEqual(audit_export_inventory(self.root)["pendingPathReviews"], [])
        item["executionWitness"]["name"] = "invalid-name"
        save()
        with self.assertRaisesRegex(ValueError, "CURRENT_EXPORT_WITNESS_INVALID"):
            audit_export_inventory(self.root)
        del item["executionWitness"]
        item["legacyId"] = "OUT-999"
        save()
        with self.assertRaisesRegex(ValueError, "CURRENT_EXPORT_LEGACY_BINDING"):
            audit_export_inventory(self.root)


if __name__ == "__main__":
    unittest.main()
