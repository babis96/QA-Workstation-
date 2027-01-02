import hashlib
import json
import subprocess
import tempfile
import unittest
from pathlib import Path

from lib.first_client_readiness import PACKAGE_IDS, candidate_integrity, evaluate_gates


class FirstClientReadinessTests(unittest.TestCase):
    def test_gate_order_and_unverified_approvals(self):
        rows = [{"id": i, "effective": "done", "status": "done",
                 "candidate": {"valid": True, "engineeringComplete": True}}
                for i in PACKAGE_IDS]
        rows[0]["candidate"] = {"valid": True}
        self.assertEqual(evaluate_gates(rows, False, True, True, True)["G1"], "NO_GO")
        self.assertEqual(evaluate_gates(rows, True, False, True, True)["G2"], "NOT_VERIFIED")
        self.assertEqual(evaluate_gates(rows, True, True, True, False)["G3"], "NO_GO")
        self.assertEqual(evaluate_gates(rows, True, True, True, True)["G3"], "FULL_RELEASE")
        self.assertEqual(evaluate_gates(rows, True, True, True, True, False)["G1"], "NO_GO")
        self.assertEqual(evaluate_gates(rows, True, True, True, True, False)["G3"], "NO_GO")
        rows[1] = {**rows[1], "effective": "awaiting_verification", "status": "awaiting_verification",
                   "candidate": {"valid": True, "engineeringComplete": True}}
        self.assertEqual(evaluate_gates(rows, True, True, True, True)["G0"], "PREPARED")
        self.assertEqual(evaluate_gates(rows, True, True, True, True)["G1"], "NO_GO")
        rows[1]["candidate"] = {"valid": True, "engineeringComplete": False}
        self.assertEqual(evaluate_gates(rows, True, True, True, True)["G0"], "NO_GO")
        rows[1]["candidate"] = {"valid": False}
        self.assertEqual(evaluate_gates(rows, True, True, True, True)["G0"], "NO_GO")
        rows[0] = rows[1]
        self.assertEqual(evaluate_gates(rows, True, True, True, True)["G0"], "NO_GO")

    def test_done_receipt_cannot_override_incomplete_or_stale_evidence(self):
        rows = [{"id": i, "effective": "done", "status": "done",
                 "candidate": {"valid": True, "engineeringComplete": True}}
                for i in PACKAGE_IDS]
        rows[0]["candidate"] = {"valid": True}
        self.assertEqual(evaluate_gates(rows, True, True, True, True)["G3"], "FULL_RELEASE")
        for candidate in ({"valid": False, "engineeringComplete": True},
                          {"valid": True, "engineeringComplete": False},
                          {"valid": True}):
            with self.subTest(candidate=candidate):
                rows[1]["candidate"] = candidate
                gates = evaluate_gates(rows, True, True, True, True)
                self.assertEqual(gates, {"G0": "NO_GO", "G1": "NO_GO",
                                         "G2": "NOT_VERIFIED", "G3": "NO_GO"})
        rows[1]["candidate"] = {"valid": True, "engineeringComplete": True}
        rows[0]["status"] = rows[0]["effective"] = "awaiting_verification"
        self.assertEqual(evaluate_gates(rows, True, True, True, True)["G0"], "NO_GO")

    def test_candidate_rejects_changed_artifacts_logs_and_unobserved_names(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp).resolve()
            def git(*args):
                return subprocess.check_output(["git", "-C", str(root), *args], stderr=subprocess.DEVNULL).decode().strip()
            def write(name, data):
                p = root / name
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_text(data)
            def sha(name):
                return hashlib.sha256((root / name).read_bytes()).hexdigest()
            git("init")
            git("config", "user.name", "test")
            git("config", "user.email", "test@example.invalid")
            write("lib/code.mjs", "export const ok = true;\n")
            write("tests/example.test.mjs", "test('observed', () => {});\n")
            git("add", ".")
            git("commit", "-m", "source")
            source = git("rev-parse", "HEAD")
            log = ".backlog/evidence/logs/run.log"
            write(log, "✔ observed (1ms)\nℹ pass 1\n")
            candidate = {"schema_version": 1, "package_id": "QA-0509", "status": "CANDIDATE_EVIDENCE_READY",
                         "source_commit": source, "artifacts": [{"path": "lib/code.mjs", "sha256": sha("lib/code.mjs")}],
                         "verification": [{"command": "node --test tests/example.test.mjs", "exit_code": 0,
                            "executed": 1, "failed": 0, "skipped": 0, "names": ["observed"],
                            "log_path": log, "log_sha256": sha(log)}],
                         "coverage": [{"id": "QBE-001", "disposition": "LOCAL_CANDIDATE_REVIEW_REQUIRED",
                            "remaining": "independent review", "evidence": [
                                {"path": "tests/example.test.mjs", "namedCheck": "observed"}]}]}
            name = ".backlog/evidence/QA-0509-candidate.json"
            write(name, json.dumps(candidate))
            git("add", ".")
            git("commit", "-m", "candidate")
            check = lambda: candidate_integrity(root, "QA-0509", {"QBE-001"})["valid"]
            self.assertTrue(check())
            write("lib/code.mjs", "changed")
            self.assertFalse(check())
            write("lib/code.mjs", "export const ok = true;\n")
            write("tests/example.test.mjs", "test('observed', () => { throw Error(); });\n")
            self.assertFalse(check())
            write("tests/example.test.mjs", "test('observed', () => {});\n")
            write(log, "✔ invented (1ms)\n")
            self.assertFalse(check())
            candidate["verification"][0]["log_sha256"] = sha(log)
            write(name, json.dumps(candidate))
            self.assertFalse(check())


if __name__ == "__main__":
    unittest.main()
