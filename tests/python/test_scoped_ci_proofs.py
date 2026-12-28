import copy
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

from scripts.audit_scoped_ci_proofs import (
    IDS, SCOPED_IDS, EXTENDED_TESTS, EXTENDED_SOURCES, require_extended_coverage, validate,
)


class ScopedCiProofTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        def git(*args):
            return subprocess.check_output(["git", *args], cwd=self.root, stderr=subprocess.PIPE).decode().strip()
        self.git = git
        git("init", "-q")
        git("config", "user.name", "Test")
        git("config", "user.email", "test@example.invalid")
        for name, value in {
            "lib/fixture.mjs": "export const fixture = true;\n",
            "tests/example.test.mjs": "test('fixture check',()=>{});\n",
            "certifications/PRODUCT-INCREMENT-001.md": "Synthetic test evidence\n",
        }.items():
            file = self.root / name
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_text(value)
        git("add", ".")
        git("commit", "-qm", "test tree")
        self.manifest = json.dumps({"suites": [{"file": "tests/example.test.mjs",
                                                 "requiredNames": ["fixture check"]}]}).encode()
        digest = lambda b: hashlib.sha256(b).hexdigest()
        self.evidence = {"verified": {k: "certifications/PRODUCT-INCREMENT-001.md" for k in IDS}}
        self.doc = {"version": 1, "ci": {"sourceCommit": git("rev-parse", "HEAD"),
                    "sourceTree": git("rev-parse", "HEAD^{tree}"), "runId": 123,
                    "primaryReceipt": "a" * 64, "independentReceipt": "b" * 64,
                    "manifestSha256": digest(self.manifest)},
                    "sourceFiles": {name: digest((self.root / name).read_bytes())
                                    for name in ("lib/fixture.mjs", "tests/example.test.mjs")},
                    "proofs": {k: {"evidence": self.evidence["verified"][k], "scope": "Local check",
                                "tests": [{"path": "tests/example.test.mjs", "name": "fixture check"}]} for k in IDS}}

    def check(self, doc=None, manifest=None):
        return validate(self.root, doc or self.doc, manifest or self.manifest, self.evidence, True)

    def test_exact_tree_and_named_checks_are_accepted(self):
        self.assertEqual(self.check(), {"checkpoints": 4, "pendingRetest": 0, "sourceFiles": 2, "commitVerified": True})

    def test_changed_source_is_rejected(self):
        (self.root / "lib/fixture.mjs").write_text("changed")
        with self.assertRaisesRegex(ValueError, "PROOF_SOURCE_CHANGED"):
            self.check()

    def test_pending_retest_never_certifies_changed_source(self):
        doc = copy.deepcopy(self.doc)
        path = self.root / "lib/fixture.mjs"
        path.write_text("changed")
        proof = "certifications/PRODUCT-INCREMENT-001.md"
        doc["pendingRetest"] = {"evidence": proof, "sourceChanges": {
            "lib/fixture.mjs": hashlib.sha256(path.read_bytes()).hexdigest()}}
        self.evidence = {"verified": {}, "partial": {key: {"evidence": proof} for key in IDS}}
        self.assertEqual(self.check(doc)["checkpoints"], 0)
        self.assertEqual(self.check(doc)["pendingRetest"], 4)
        self.evidence["verified"][next(iter(IDS))] = proof
        with self.assertRaisesRegex(ValueError, "PROOF_RETEST_REGISTER"):
            self.check(doc)
        self.evidence["verified"].clear()
        path.write_text("changed again")
        with self.assertRaisesRegex(ValueError, "PROOF_SOURCE_CHANGED"):
            self.check(doc)

    def test_unexecuted_test_is_rejected(self):
        doc = copy.deepcopy(self.doc)
        doc["proofs"][next(iter(IDS))]["tests"][0]["name"] = "missing test"
        with self.assertRaisesRegex(ValueError, "PROOF_TEST_NOT_MANDATORY"):
            self.check(doc)

    def test_wrong_commit_and_missing_receipt_are_rejected(self):
        for field in ("sourceCommit", "sourceTree", "independentReceipt"):
            doc = copy.deepcopy(self.doc)
            doc["ci"][field] = "0" * (64 if field.endswith("Receipt") else 40)
            with self.assertRaises(ValueError):
                self.check(doc)

    def test_missing_checkpoint_and_wrong_register_are_rejected(self):
        doc = copy.deepcopy(self.doc)
        del doc["proofs"][next(iter(IDS))]
        with self.assertRaisesRegex(ValueError, "PROOF_CHECKPOINT_SET"):
            self.check(doc)
        self.evidence["verified"].clear()
        with self.assertRaisesRegex(ValueError, "PROOF_REGISTER"):
            self.check()

    def test_scoped_gates_require_pinned_manifest_and_distinct_receipts(self):
        manifest = self.root / "config/product-scoped-gates.json"
        manifest.parent.mkdir()
        raw = json.dumps({"suites": [{"file": "tests/example.test.mjs",
                                      "requiredNames": ["fixture check"]}]}).encode()
        manifest.write_bytes(raw)
        self.git("add", ".")
        self.git("commit", "-qm", "pin scoped gates")
        doc = copy.deepcopy(self.doc)
        doc["ci"].update(sourceCommit=self.git("rev-parse", "HEAD"),
                         sourceTree=self.git("rev-parse", "HEAD^{tree}"),
                         scopedManifestSha256=hashlib.sha256(raw).hexdigest(),
                         scopedPrimaryReceipt="c" * 64, scopedIndependentReceipt="d" * 64)
        for key in SCOPED_IDS:
            doc["proofs"][key] = copy.deepcopy(next(iter(doc["proofs"].values())))
            self.evidence["verified"][key] = "certifications/PRODUCT-INCREMENT-001.md"
        self.assertEqual(self.check(doc)["checkpoints"], 6)
        bad = copy.deepcopy(doc)
        bad["ci"]["scopedIndependentReceipt"] = bad["ci"]["scopedPrimaryReceipt"]
        with self.assertRaisesRegex(ValueError, "PROOF_SCOPED_RECEIPTS"):
            self.check(bad)
        manifest.write_text(json.dumps({"suites": []}))
        with self.assertRaisesRegex(ValueError, "PROOF_SCOPED_GATE_REMOVED"):
            self.check(doc)

    def test_extended_proofs_require_every_named_check_and_source(self):
        for key in EXTENDED_TESTS:
            checks = [{"path": path, "name": name} for path, name in EXTENDED_TESTS[key]]
            files = EXTENDED_SOURCES[key]
            require_extended_coverage(key, {"tests": checks}, files)
            with self.assertRaisesRegex(ValueError, "PROOF_EXTENDED_COVERAGE"):
                require_extended_coverage(key, {"tests": checks[1:]}, files)
            with self.assertRaisesRegex(ValueError, "PROOF_EXTENDED_COVERAGE"):
                require_extended_coverage(key, {"tests": checks}, set())


if __name__ == "__main__":
    unittest.main()
