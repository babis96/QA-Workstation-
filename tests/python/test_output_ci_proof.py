import copy
import json
import unittest
from pathlib import Path
from lib.output_ci_proof import AUDITOR_FILES, WITNESSES, report_hash, validate_output_proof

ROOT = Path(__file__).resolve().parents[2]


class OutputProofTests(unittest.TestCase):
    def setUp(self):
        self.raw = (ROOT / "config/legacy-output-review.json").read_bytes()
        review = json.loads(self.raw)
        rows = review["routes"] + review["additional"]
        self.files = {p: "test" for p in AUDITOR_FILES | {r["path"] for r in rows} |
                      {r["test"]["path"] for r in rows} | {r["path"] for r in review["support"]}}
        self.witness_bytes = (ROOT / WITNESSES).read_bytes()
        witnesses = json.loads(self.witness_bytes)
        results = [{"id": r["id"], "status": "entry-executed" if witnesses[r["id"]]["kind"] == "entry" else "function-called"} for r in rows]
        entries = sum(r["status"] == "entry-executed" for r in results)
        report = {"version": 3,
                  "scope": "named-test entrypoint and function execution only; no external output approval",
                  "namedTests": len({(r["test"]["path"], r["test"]["name"]) for r in rows}),
                  "counts": {"entry-executed": entries, "function-called": len(rows) - entries, "unobserved": 0},
                  "rows": results}
        digest = report_hash(report)
        self.proof = {"checkpoint": "FIX-007-04", "evidence": "certifications/PRODUCT-INCREMENT-108.md",
                      "primaryReceipt": digest, "independentReceipt": digest, "report": report}
        self.ci = {"runId": 123}
        self.evidence = {"verified": {"FIX-007-04": self.proof["evidence"]}}

    def validate(self):
        return validate_output_proof(self.proof, self.ci, self.files, self.raw, self.evidence, self.witness_bytes)

    def test_exact_review_and_matching_receipts(self):
        self.assertEqual(self.validate()["routes"], 60)
        self.proof["independentReceipt"] = "0" * 64
        with self.assertRaisesRegex(ValueError, "OUTPUT_PROOF_RECEIPT"):
            self.validate()

    def test_missing_duplicate_unobserved_and_source_paths_fail(self):
        original = copy.deepcopy(self.proof)
        for change in (lambda r: r["rows"].pop(),
                       lambda r: r["rows"][1].update(id=r["rows"][0]["id"]),
                       lambda r: r["rows"][0].update(status="unobserved"),
                       lambda r: r["counts"].update({"function-called": 0})):
            self.proof = copy.deepcopy(original)
            change(self.proof["report"])
            with self.assertRaisesRegex(ValueError, "OUTPUT_PROOF_"):
                self.validate()
        self.proof = original
        del self.files["scripts/audit-output-execution.mjs"]
        with self.assertRaisesRegex(ValueError, "OUTPUT_PROOF_SOURCE_COVERAGE"):
            self.validate()

    def test_checkpoint_must_match_the_register(self):
        self.evidence["verified"].clear()
        with self.assertRaisesRegex(ValueError, "OUTPUT_PROOF_REGISTER"):
            self.validate()
