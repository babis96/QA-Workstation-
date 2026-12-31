"""Offline regression tests for the QA backlog protocol."""
import copy
import hashlib
import importlib.util
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
SPEC = importlib.util.spec_from_file_location("qa_backlog", ROOT / ".backlog/backlog.py")
bp = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(bp)


class BacklogProtocolTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.project = bp.Project(ROOT)
        cls.tasks = cls.project.load()

    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        shutil.copytree(ROOT / ".backlog/tasks", self.root / ".backlog/tasks")
        self.project = bp.Project(self.root)
        self.local = self.project.load()
        # Isolate test state from legitimate future backlog progress.
        for task in self.local.values():
            task.update(status="open", worker=None, lease=None, result=None, revision=1,
                        events=[{"at": 1, "actor": "fixture", "action": "add", "detail": "Test fixture"}])

    def review(self, phase="A"):
        entries = {}
        for ident, task in self.local.items():
            if bp.legacy(task) and task["provenance"]["phase"] == phase:
                entries[ident] = {
                    "spec_hash": bp.spec_hash(task),
                    "dependency_notes": "Fixture review of source and dependencies.",
                    "disposition": "blocked",
                    "reason": "Not yet reviewed for execution.",
                    "artifacts": [],
                    "checks": {a["id"]: [] for a in task["acceptance"]},
                }
        entry = entries.get("QBE-001")
        if entry:
            entry.update(disposition="ready", reason="Controlled test fixture.",
                         artifacts=["src/example.py"],
                         checks={"AC1": ["unit-positive"], "AC2": ["unit-negative"]})
        review = {"phase": phase, "tasks": entries, "unresolved": []}
        path = self.root / ".backlog/reviews" / (phase + ".json")
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(review))
        return review, path

    def git(self, *args):
        return subprocess.run(["git", "-C", str(self.root), *args], capture_output=True,
                              text=True, check=True).stdout.strip()

    def fixture_report(self):
        self.git("init", "-q")
        self.git("config", "user.email", "fixture@example.invalid")
        self.git("config", "user.name", "Fixture")
        source = self.root / "src/example.py"
        source.parent.mkdir()
        source.write_text("answer = 42\n")
        self.git("add", "src/example.py")
        self.git("commit", "-qm", "Fixture")
        commit = self.git("rev-parse", "HEAD")
        log = self.root / ".backlog/logs/test.txt"
        log.parent.mkdir()
        log.write_text("Controlled test output\n")
        sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
        return {
            "task_id": "QBE-001", "source_commit": commit,
            "artifacts": [{"path": "src/example.py", "sha256": sha(source)}],
            "runs": [{"name": name, "executed": 1, "failed": 0, "skipped": 0,
                      "log_path": ".backlog/logs/test.txt", "log_sha256": sha(log)}
                     for name in ("unit-positive", "unit-negative")],
        }

    def test_import_preserves_ids_and_historical_status(self):
        imported = {i: t for i, t in self.tasks.items() if bp.legacy(t)}
        trace = json.loads((ROOT / "config/product-traceability.json").read_text())
        self.assertEqual(set(imported), {r["id"] for r in trace["requirements"]})
        self.assertTrue(all(imported[r["id"]]["provenance"]["historical_status"] == r["historicalStatus"]
                            for r in trace["requirements"]))
        self.assertTrue(all(t["provenance"]["original_primary"] == "none" or
                            t["provenance"]["original_primary"] in t["depends_on"]
                            for t in imported.values()))

    def checkpoint_review(self, group="001"):
        entries = {}
        for ident, task in self.local.items():
            if bp.checkpoint(task) and task["provenance"]["group"] == group:
                entries[ident] = {
                    "spec_hash": bp.spec_hash(task), "dependency_notes": "Fixture dependencies reviewed.",
                    "mapping_notes": "Fixture overlap reviewed.", "related_requirements": ["QBE-001"],
                    "disposition": "blocked", "reason": "Fixture blocked.", "artifacts": [],
                    "checks": {"AC1": []},
                }
        entry = entries.get("FIX-001-01")
        if entry:
            entry.update(disposition="ready", reason="Controlled test fixture.",
                         artifacts=["src/example.py"], checks={"AC1": ["unit-positive", "unit-negative"]})
        review = {"group": group, "tasks": entries, "unresolved": []}
        path = self.root / (".backlog/reviews/FIX-" + group + ".json")
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(review))
        return review, path

    def test_checkpoint_import_and_mapping(self):
        source = json.loads((ROOT / "config/product-checkpoints.json").read_text())
        imported = {i: t for i, t in self.tasks.items() if bp.checkpoint(t)}
        self.assertEqual(set(imported), {r["id"] for r in source["checkpoints"]})
        # Provenance describes the pinned import, while the live register can advance.
        snapshots = {}
        for row in source["checkpoints"]:
            prov = imported[row["id"]]["provenance"]
            commit, blob = prov["source_commit"], prov["source_blob"]
            if commit not in snapshots:
                object_name = commit + ":config/product-checkpoints.json"
                actual_blob = subprocess.check_output(
                    ["git", "-C", str(ROOT), "rev-parse", object_name], text=True).strip()
                data = subprocess.check_output(["git", "-C", str(ROOT), "show", object_name])
                snapshots[commit] = (actual_blob, {r["id"]: r for r in json.loads(data)["checkpoints"]})
            actual_blob, pinned = snapshots[commit]
            self.assertEqual(blob, actual_blob)
            original = pinned[row["id"]]
            self.assertEqual((prov["source_status"], prov["source_description"],
                              prov["source_remaining"], prov["source_evidence"]),
                             (original["status"], original["description"],
                              original["remaining"], original["evidence"]))
            self.assertEqual(row["description"], original["description"])
        review, _ = self.checkpoint_review()
        ctx = bp.Context(self.project, self.local)
        ctx.validate_checkpoint_review(review, "001")
        bad = copy.deepcopy(review)
        bad["tasks"]["FIX-001-01"]["related_requirements"] = ["MISSING-001"]
        with self.assertRaises(bp.Error):
            ctx.validate_checkpoint_review(bad, "001")
        bad = copy.deepcopy(review)
        bad["tasks"].pop("FIX-001-02")
        with self.assertRaises(bp.Error):
            ctx.validate_checkpoint_review(bad, "001")
        self.assertEqual(ctx.state(self.local["FIX-001-01"]), "waiting")

    def test_checkpoint_report_uses_reviewed_paths_and_checks(self):
        self.checkpoint_review()
        report = self.fixture_report()
        report["task_id"] = "FIX-001-01"
        ctx = bp.Context(self.project, self.local)
        task = self.local["FIX-001-01"]
        ctx.validate_report(report, task, ".backlog/evidence/FIX-001-01.json")
        report["runs"][0]["skipped"] = 1
        with self.assertRaises(bp.Error):
            ctx.validate_report(report, task, ".backlog/evidence/FIX-001-01.json")
        self.local["FIX-001-01"]["outcome"] += " changed"
        with self.assertRaises(bp.Error):
            bp.Context(self.project, self.local).validate_report(report, task, ".backlog/evidence/FIX-001-01.json")

    def test_incomplete_review_and_spec_drift_fail(self):
        review, path = self.review()
        ctx = bp.Context(self.project, self.local)
        ctx.validate_phase_review(review, "A")
        bad = copy.deepcopy(review)
        bad["tasks"].pop("QBE-001")
        with self.assertRaises(bp.Error):
            ctx.validate_phase_review(bad, "A")
        bad = copy.deepcopy(review)
        bad["tasks"]["QBE-001"]["checks"]["AC1"] = []
        with self.assertRaises(bp.Error):
            ctx.validate_phase_review(bad, "A")
        self.local["QBE-001"]["outcome"] += " changed"
        with self.assertRaises(bp.Error):
            bp.Context(self.project, self.local).validate_phase_review(review, "A")

    def test_report_requires_matching_commit_logs_and_runs(self):
        self.review()
        report = self.fixture_report()
        ctx = bp.Context(self.project, self.local)
        task = self.local["QBE-001"]
        ctx.validate_report(report, task, ".backlog/evidence/QBE-001.json")
        for field, value in (("skipped", 1), ("failed", 1), ("executed", 0), ("name", "unknown")):
            bad = copy.deepcopy(report)
            bad["runs"][0][field] = value
            with self.assertRaises(bp.Error):
                ctx.validate_report(bad, task, ".backlog/evidence/QBE-001.json")
        bad = copy.deepcopy(report)
        bad["source_commit"] = "0" * 40
        with self.assertRaises(bp.Error):
            ctx.validate_report(bad, task, ".backlog/evidence/QBE-001.json")
        (self.root / "src/example.py").write_text("answer = 0\n")
        with self.assertRaises(bp.Error):
            bp.Context(self.project, self.local).validate_report(report, task, ".backlog/evidence/QBE-001.json")

    def test_claim_requires_phase_gate_and_blocked_review(self):
        ctx = bp.Context(self.project, self.local)
        self.assertEqual(ctx.state(self.local["QBE-001"]), "waiting")
        self.review()
        self.assertNotEqual(bp.Context(self.project, self.local).state(self.local["QBE-001"]), "ready")
        self.assertEqual(ctx.state(self.local["QA-0101"]), "ready")

    def test_parent_prerequisites_cannot_be_dropped(self):
        self.local["QA-0001"]["depends_on"] = ["QA-0102"]
        with self.assertRaises(bp.Error):
            bp.validate_graph(self.local)

    def test_unsigned_or_skipped_report_never_finishes(self):
        self.review()
        report = self.fixture_report()
        report["runs"][0]["skipped"] = 1
        ctx = bp.Context(self.project, self.local)
        with self.assertRaises(bp.Error):
            ctx.validate_report(report, self.local["QBE-001"], ".backlog/evidence/QBE-001.json")

    def trust_directory(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        return Path(temp.name)

    def test_signature_and_role_verification(self):
        trust_dir = self.trust_directory()
        key = trust_dir / "private.pem"
        pub = trust_dir / "public.pem"
        subprocess.run(["openssl", "genpkey", "-algorithm", "ED25519", "-out", str(key)], check=True, capture_output=True)
        subprocess.run(["openssl", "pkey", "-in", str(key), "-pubout", "-out", str(pub)], check=True, capture_output=True)
        trust = trust_dir / "trust.json"
        trust.write_text(json.dumps({"reviewer": {"role": "independent", "public_key": str(pub)}}))
        trust.chmod(0o600)
        self.review()
        task = self.local["QA-0101"]
        # The phase review is signed only after the actual review process.
        task.update(status="awaiting_verification", worker="worker")
        ctx = bp.Context(self.project, self.local, trust_path=str(trust))
        payload = bp.unsigned_payload(task, ctx, "reviewer", "independent", ctx.now)
        receipt = {"payload": payload, "signature": bp.sign_payload(payload, key)}
        bp.verify_receipt(receipt, task, ctx, "reviewer", str(trust))
        tampered = copy.deepcopy(receipt)
        tampered["payload"]["checks"][0]["pass"] = False
        with self.assertRaises(bp.Error):
            bp.verify_receipt(tampered, task, ctx, "reviewer", str(trust))
        with self.assertRaises(bp.Error):
            bp.verify_receipt(receipt, task, ctx, "worker", str(trust))

    def test_trust_rejects_worktree_and_unsafe_permissions(self):
        trust_dir = self.trust_directory()
        trust = trust_dir / "trust.json"
        trust.write_text("{}")
        trust.chmod(0o644)
        with self.assertRaises(bp.Error):
            bp.trust_entry(str(trust), "reviewer", self.root)
        trust.chmod(0o600)
        trust_dir.chmod(0o755)
        with self.assertRaises(bp.Error):
            bp.trust_entry(str(trust), "reviewer", self.root)
        trust_dir.chmod(0o700)
        local = self.root / "trust.json"
        local.write_text("{}")
        local.chmod(0o600)
        with self.assertRaises(bp.Error):
            bp.trust_entry(str(local), "reviewer", self.root)
        link = trust_dir / "link.json"
        link.symlink_to(trust)
        with self.assertRaises(bp.Error):
            bp.trust_entry(str(link), "reviewer", self.root)

    def test_signed_lifecycle_and_stale_evidence(self):
        self.review()
        report = self.fixture_report()
        target = self.root / ".backlog/evidence/QBE-001.json"
        target.parent.mkdir(parents=True)
        target.write_text(json.dumps(report))
        for task in self.local.values():
            path = self.root / ".backlog/tasks" / (task["id"] + ".json")
            path.write_text(json.dumps(task))
        trust_dir = self.trust_directory()
        key, pub = trust_dir / "private.pem", trust_dir / "public.pem"
        subprocess.run(["openssl", "genpkey", "-algorithm", "ED25519", "-out", str(key)], check=True, capture_output=True)
        subprocess.run(["openssl", "pkey", "-in", str(key), "-pubout", "-out", str(pub)], check=True, capture_output=True)
        trust = trust_dir / "trust.json"
        trust.write_text(json.dumps({"reviewer": {"role": "independent", "public_key": str(pub)}}))
        trust.chmod(0o600)
        base = [sys.executable, str(ROOT / ".backlog/backlog.py"), "--root", str(self.root), "--trust", str(trust)]
        def call(*args):
            p = subprocess.run(base + list(map(str, args)), capture_output=True, text=True)
            self.assertEqual(p.returncode, 0, p.stderr + p.stdout)
            return json.loads(p.stdout)
        def complete(ident):
            task = call("show", ident, "--format", "json")
            claimed = call("claim", ident, "--rev", task["revision"], "--actor", "worker",
                           "--capability", 3, "--actions", "read,edit,test")
            submitted = call("submit", ident, "--rev", claimed["revision"], "--actor", "worker",
                             "--token", claimed["lease"]["token"])
            receipt = call("attest", ident, "--actor", "reviewer", "--private-key", key)
            receipt_file = self.root / "receipt.json"
            receipt_file.write_text(json.dumps(receipt))
            return call("finish", ident, "--rev", submitted["revision"], "--actor", "reviewer",
                        "--receipt", receipt_file)
        self.assertEqual(complete("QA-0101")["status"], "done")
        self.assertEqual(complete("QBE-001")["status"], "done")
        (self.root / "src/example.py").write_text("answer = 0\n")
        states = {t["id"]: t["effective"] for t in call("status")}
        self.assertEqual(states["QBE-001"], "stale")


if __name__ == "__main__":
    unittest.main(verbosity=2)
