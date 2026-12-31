"""Synthetic signed records exercise the real private evidence verifier."""
import copy
import hashlib
import importlib.util
import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

from lib.first_client_external_evidence import assess_external, G1_REFS, G2_REFS, G3_REFS, STAGES

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("test_backlog", ROOT / ".backlog/backlog.py")
bp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bp)


class ExternalEvidenceTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.dir = Path(self.tmp.name).resolve()
        os.chmod(self.dir, 0o700)
        (self.dir / "evidence").mkdir(mode=0o700)
        self.key = self.dir / "key.pem"
        self.pub = self.dir / "public.pem"
        for args in (["openssl", "genpkey", "-algorithm", "ED25519", "-out", str(self.key)],
                     ["openssl", "pkey", "-in", str(self.key), "-pubout", "-out", str(self.pub)]):
            subprocess.run(args, check=True, capture_output=True)
        for file in (self.key, self.pub):
            os.chmod(file, 0o600)
        self.trust = self.write("trust.json", {"reviewer": {"role": "human", "public_key": "public.pem"}})
        self.commit = "a" * 40
        self.policy = self.blob("policy")
        self.engagement = self.blob("engagement")
        self.manifest = {"version": 1, "sourceCommit": self.commit, "policySha256": self.policy,
                         "engagementSha256": self.engagement, "receipts": {}}
        self.file = self.dir / "manifest.json"

    def write(self, name, value):
        file = self.dir / name
        file.write_text(json.dumps(value), encoding="utf-8")
        os.chmod(file, 0o600)
        return file

    def blob(self, label):
        raw = ("synthetic " + label).encode()
        digest = hashlib.sha256(raw).hexdigest()
        file = self.dir / "evidence" / (digest + ".bin")
        file.write_bytes(raw)
        os.chmod(file, 0o600)
        return digest

    def facts(self, gate):
        if gate == "G1":
            return {**{k: self.blob(k) for k in G1_REFS}, "ownerApproved": True, "openSafetyIssues": 0}
        if gate == "G2":
            f = {k: self.blob(k) for k in G2_REFS}
            return {**f, "consent": True, "cleanRetest": True, "coverageAcknowledged": True,
                    "reportSha256": f["delivery"], "receiptReportSha256": f["delivery"],
                    "findingSha256": f["finding"], "reproducedFindingSha256": f["finding"],
                    "retestedFindingSha256": f["finding"]}
        orders = [{"orderSha256": self.blob("order" + str(i)), "paymentSha256": self.blob("payment" + str(i)),
                   "timeSha256": self.blob("time" + str(i)), "currency": "EUR", "paidMinor": 9900,
                   "refundMinor": 0, "operatorStagesMs": {k: 100000 for k in STAGES},
                   "machineMs": 9000000} for i in range(10)]
        return {**{k: self.blob(k) for k in G3_REFS}, "orders": orders, "correctFindings": 19,
                "assessedFindings": 20, "unreviewedFindings": 4, "ownerApproved": True}

    def sign(self, gate, facts=None):
        p = {"version": 1, "project": "QA", "gate": gate, "sourceCommit": self.commit,
             "policySha256": self.policy, "scopeSha256": self.engagement if gate == "G2" else self.policy,
             "verifier": "reviewer", "at": 1000, "expiresAt": 2000, "facts": facts or self.facts(gate)}
        self.manifest["receipts"][gate] = {"payload": p, "signature": bp.sign_payload(p, self.key)}

    def check(self, now=1500, commit=None):
        self.write("manifest.json", self.manifest)
        return assess_external(ROOT, bp, self.file, self.trust, commit or self.commit, now=now)

    def test_signed_private_evidence_and_targets_are_checked(self):
        for gate in ("G1", "G2", "G3"):
            self.sign(gate)
        result = self.check()
        self.assertTrue(all(g["verified"] for g in result.values()))
        self.assertEqual(result["G3"]["metrics"]["paidOrders"], 10)
        self.assertEqual(result["G3"]["metrics"]["p90OperatorMs"], 600000)
        self.assertFalse(any(g["verified"] for g in self.check(now=2000).values()))
        self.assertFalse(any(g["verified"] for g in self.check(commit="b" * 40).values()))

    def test_modified_signature_evidence_and_private_paths_fail_closed(self):
        self.sign("G1")
        self.manifest["receipts"]["G1"]["payload"]["facts"]["ownerApproved"] = False
        self.assertFalse(self.check()["G1"]["verified"])
        self.sign("G1")
        digest = self.manifest["receipts"]["G1"]["payload"]["facts"]["terms"]
        file = self.dir / "evidence" / (digest + ".bin")
        file.write_bytes(b"changed")
        self.assertFalse(self.check()["G1"]["verified"])
        file.unlink()
        file.symlink_to(self.key)
        self.assertFalse(self.check()["G1"]["verified"])
        self.assertFalse(any(g["verified"] for g in assess_external(ROOT, bp, None, None, self.commit).values()))

    def test_pilot_requires_matching_reproduction_and_receipt(self):
        facts = self.facts("G2")
        facts["retestedFindingSha256"] = self.blob("different finding")
        self.sign("G2", facts)
        self.assertFalse(self.check()["G2"]["verified"])
        facts = self.facts("G2")
        facts["receiptReportSha256"] = self.blob("different report")
        self.sign("G2", facts)
        self.assertFalse(self.check()["G2"]["verified"])

    def test_commercial_counts_duplicates_and_measured_targets_fail_closed(self):
        original = self.facts("G3")
        cases = []
        f = copy.deepcopy(original); f["orders"].pop(); cases.append(f)
        f = copy.deepcopy(original); f["orders"][0]["paymentSha256"] = f["orders"][1]["paymentSha256"]; cases.append(f)
        f = copy.deepcopy(original); f["orders"][0]["paidMinor"] = 0; cases.append(f)
        f = copy.deepcopy(original)
        for o in f["orders"]: o["operatorStagesMs"]["intake"] = 2_000_000
        cases.append(f)
        f = copy.deepcopy(original); f["correctFindings"] = 18; cases.append(f)
        f = copy.deepcopy(original); f["assessedFindings"] = 0; cases.append(f)
        for facts in cases:
            with self.subTest():
                self.sign("G3", facts)
                self.assertFalse(self.check()["G3"]["verified"])

    def test_trust_role_and_evidence_permissions_are_enforced(self):
        self.sign("G1")
        self.write("trust.json", {"reviewer": {"role": "independent", "public_key": "public.pem"}})
        self.assertFalse(self.check()["G1"]["verified"])
        self.write("trust.json", {"reviewer": {"role": "human", "public_key": "public.pem"}})
        os.chmod(self.file, 0o644)
        self.assertFalse(assess_external(ROOT, bp, self.file, self.trust, self.commit, now=1500)["G1"]["verified"])


if __name__ == "__main__":
    unittest.main()
