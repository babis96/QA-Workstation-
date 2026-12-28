"""A pending historical receipt must never certify a changed output checkpoint."""
import copy
import unittest
from unittest.mock import patch

from tests.python import test_scoped_ci_proofs as scoped
from scripts.audit_scoped_ci_proofs import OUTPUT_CHECKPOINT


class PendingOutputProofTests(unittest.TestCase):
    def setUp(self):
        self.fixture = scoped.ScopedCiProofTests("test_exact_tree_and_named_checks_are_accepted")
        self.fixture.setUp()
        self.addCleanup(self.fixture.doCleanups)
        f = self.fixture
        for name in ("config/legacy-output-review.json", "config/legacy-output-witnesses.json"):
            p = f.root / name
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text("{}")
        f.git("add", ".")
        f.git("commit", "-qm", "historical output review")
        f.doc["ci"].update(sourceCommit=f.git("rev-parse", "HEAD"),
                           sourceTree=f.git("rev-parse", "HEAD^{tree}"))
        f.doc["outputProof"] = {"evidence": "certifications/PRODUCT-INCREMENT-001.md"}
        f.evidence["verified"][OUTPUT_CHECKPOINT] = f.doc["outputProof"]["evidence"]
        source = f.root / "lib/fixture.mjs"
        source.write_text("changed")
        import hashlib
        f.doc["pendingRetest"] = {"evidence": "certifications/PRODUCT-INCREMENT-001.md",
                                  "sourceChanges": {"lib/fixture.mjs": hashlib.sha256(source.read_bytes()).hexdigest()}}
        f.evidence = {"verified": {}, "partial": {
            k: {"evidence": "certifications/PRODUCT-INCREMENT-001.md"}
            for k in set(f.doc["proofs"]) | {OUTPUT_CHECKPOINT}}}

    @patch("scripts.audit_scoped_ci_proofs.validate_output_proof")
    def test_pending_output_is_not_certified(self, validate):
        result = self.fixture.check()
        self.assertEqual(result["checkpoints"], 0)
        self.assertEqual(result["pendingRetest"], 5)
        self.assertEqual(validate.call_args.args[4]["verified"][OUTPUT_CHECKPOINT],
                         self.fixture.doc["outputProof"]["evidence"])
        self.assertNotIn(OUTPUT_CHECKPOINT, self.fixture.evidence["verified"])

    def test_pending_output_cannot_be_marked_verified_or_omitted(self):
        f = self.fixture
        f.evidence["verified"][OUTPUT_CHECKPOINT] = f.doc["outputProof"]["evidence"]
        with self.assertRaisesRegex(ValueError, "OUTPUT_PROOF_RETEST_REGISTER"):
            f.check()
        f.evidence["verified"].clear()
        del f.evidence["partial"][OUTPUT_CHECKPOINT]
        with self.assertRaisesRegex(ValueError, "OUTPUT_PROOF_RETEST_REGISTER"):
            f.check()
