import unittest
import os
import tempfile
from pathlib import Path
from unittest.mock import patch

from scripts import independent_product_audit as audit
from scripts.independent_product_audit import verify_tap, order_evidence, verify_manifest_pin, verify_receipt_bytes, sha


def tap(names):
    body = ["TAP version 13"]
    body += [f"ok {i} - {name}" for i, name in enumerate(names, 1)]
    body += [f"1..{len(names)}", f"# tests {len(names)}", f"# pass {len(names)}",
             "# fail 0", "# cancelled 0", "# skipped 0", "# todo 0", "# duration_ms 1.2"]
    return "\n".join(body) + "\n"


class IndependentAuditTests(unittest.TestCase):
    def test_gate_bundle_rejects_changed_outputs(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            root.chmod(0o700)
            for name, body in (("receipt.json", b"{}"), ("0.tap", b"original")):
                (root / name).write_bytes(body)
                (root / name).chmod(0o600)
            with patch.object(audit, "source_anchor", return_value="a" * 64):
                with self.assertRaisesRegex(ValueError, "GATE_FILE_CHANGED"):
                    with audit.anchored_gate_bundle(root, "a" * 64, audit.PINNED_MANIFEST_SHA, sha(b"{}")) as bundle:
                        self.assertEqual(bundle.read("0.tap"), b"original")
                        (root / "0.tap").write_bytes(b"changed")

    def test_gate_bundle_rechecks_source_and_receipt(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            root.chmod(0o700)
            receipt = root / "receipt.json"
            receipt.write_bytes(b"{}")
            receipt.chmod(0o600)
            with patch.object(audit, "source_anchor", side_effect=["a" * 64, "b" * 64]):
                with self.assertRaisesRegex(ValueError, "GATE_SOURCE_CHANGED"):
                    with audit.anchored_gate_bundle(root, "a" * 64, audit.PINNED_MANIFEST_SHA, sha(b"{}")):
                        pass
            with patch.object(audit, "source_anchor", return_value="a" * 64):
                with self.assertRaisesRegex(ValueError, "RECEIPT_HASH"):
                    with audit.anchored_gate_bundle(root, "a" * 64, audit.PINNED_MANIFEST_SHA, sha(b"other")):
                        pass

    @unittest.skipUnless(os.name == "posix", "POSIX private file permissions")
    def test_gate_bundle_rejects_links_and_public_files(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            root.chmod(0o700)
            target = root / "target"
            target.write_bytes(b"x")
            target.chmod(0o600)
            (root / "0.tap").symlink_to(target)
            with self.assertRaisesRegex(ValueError, "GATE_FILE_PRIVATE"):
                audit.read_gate_file(root, "0.tap")
            (root / "0.tap").unlink()
            os.link(target, root / "0.tap")
            with self.assertRaisesRegex(ValueError, "GATE_FILE_PRIVATE"):
                audit.read_gate_file(root, "0.tap")
            (root / "0.tap").unlink()
            target.rename(root / "0.tap")
            (root / "0.tap").chmod(0o644)
            with self.assertRaisesRegex(ValueError, "GATE_FILE_PRIVATE"):
                audit.read_gate_file(root, "0.tap")
            with self.assertRaisesRegex(ValueError, "GATE_FILE_NAME"):
                audit.read_gate_file(root, "../0.tap")

    def test_pinned_manifest_rejects_modified_and_replaced_inputs(self):
        from pathlib import Path
        raw = Path("config/product-mandatory-gates.json").read_bytes()
        verify_manifest_pin(raw, raw)
        with self.assertRaises(ValueError):
            verify_manifest_pin(raw + b" ", raw)
        with self.assertRaises(ValueError):
            verify_manifest_pin(raw + b" ", raw + b" ")

    def test_simultaneous_report_and_receipt_change_is_rejected(self):
        import json
        report = b"ok 1 - original\n"
        receipt = json.dumps({"tapSha256": sha(report)}).encode()
        anchor = sha(receipt)
        self.assertEqual(verify_receipt_bytes(receipt, anchor)["tapSha256"], sha(report))
        changed_report = b"ok 1 - substituted\n"
        changed_receipt = json.dumps({"tapSha256": sha(changed_report)}).encode()
        with self.assertRaisesRegex(ValueError, "RECEIPT_HASH"):
            verify_receipt_bytes(changed_receipt, anchor)

    def test_valid_individual_results(self):
        self.assertEqual(verify_tap(tap(["first", "second"]), ["second", "first"]), ["first", "second"])

    def test_rejects_skips_and_missing_or_duplicate_results(self):
        good = tap(["first", "second"])
        for bad in (good.replace("ok 2 - second", "ok 2 - second # SKIP"),
                    good.replace("ok 2 - second", "not ok 2 - second"),
                    good.replace("ok 2 - second", "ok 2 - first"),
                    good.replace("ok 2 - second\n", ""),
                    good.replace("# skipped 0", "# skipped 1"), good[:-3]):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                verify_tap(bad, ["first", "second"])

    def test_rejects_unattached_order_evidence(self):
        with self.assertRaises(ValueError):
            order_evidence(tap(["first"]))

    def test_rejects_tampered_order_results(self):
        import json
        rows = []
        for i in range(20):
            rows.append({"scenario": str(i), "scope": {"orderId": str(i)},
                         "expected": {"status": "expected", "findings": []},
                         "actual": [{"engine": e, "status": "expected", "findings": []}
                                    for e in ("chromium", "firefox", "webkit")],
                         "receipt": f"{i:064x}", "printed": {"el": "a" * 64, "en": "b" * 64},
                         "visual": {lang: {"pages": 2, "embeddedCaptures": 0} for lang in ("el", "en")}})
        text = "\n".join("# " + json.dumps(row) for row in rows)
        self.assertEqual(len(order_evidence(text)), 20)
        rows[0]["actual"][0]["status"] = "unexpected"
        with self.assertRaises(ValueError):
            order_evidence("\n".join("# " + json.dumps(row) for row in rows))


class ScopedExportReviewTests(unittest.TestCase):
    def setUp(self):
        self.digest = "a" * 64
        self.actual = {"lib/a.mjs": {"sha256": self.digest},
                       "lib/b.mjs": {"sha256": self.digest}}
        self.review = {"version": 1, "routes": [
            {"id": "OUT-001", "path": "lib/a.mjs", "sha256": self.digest,
             "status": "bounded", "test": {"path": "tests/a.test.mjs", "name": "checks a"}}],
            "additional": [], "support": [{"path": "lib/b.mjs", "sha256": self.digest}]}

    def test_scoped_bindings_and_support_are_counted_separately(self):
        from scripts.independent_product_audit import summarize_scoped_export_reviews
        self.assertEqual(summarize_scoped_export_reviews(self.actual, self.review),
                         {"scopedReviewPaths": 1, "supportPaths": 1})

    def test_missing_duplicate_and_changed_bindings_are_rejected(self):
        from scripts.independent_product_audit import summarize_scoped_export_reviews
        import copy
        missing = copy.deepcopy(self.review)
        missing["support"] = []
        duplicate = copy.deepcopy(self.review)
        duplicate["support"].append({"path": "lib/a.mjs", "sha256": self.digest})
        changed = copy.deepcopy(self.review)
        changed["routes"][0]["sha256"] = "b" * 64
        unnamed = copy.deepcopy(self.review)
        unnamed["routes"][0]["test"]["name"] = ""
        for bad, reason in ((missing, "UNMAPPED"), (duplicate, "DUPLICATE"),
                            (changed, "HASH"), (unnamed, "TEST")):
            with self.subTest(reason=reason), self.assertRaisesRegex(ValueError, reason):
                summarize_scoped_export_reviews(self.actual, bad)


if __name__ == "__main__":
    unittest.main()
