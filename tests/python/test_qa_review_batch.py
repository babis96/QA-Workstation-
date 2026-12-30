import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("qa_review_batch", ROOT / "scripts/qa-review-batch.py")
batch = importlib.util.module_from_spec(spec)
spec.loader.exec_module(batch)


class BatchReviewTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.base = Path(self.temp.name)
        self.root = self.base / "repo"
        self.root.mkdir()
        self.key = self.base / "reviewer.key"
        self.key.write_text("test-only placeholder")
        self.key.chmod(0o600)
        (self.base / "reviewer.pub").write_text("test-only public key")
        self.trust = self.base / "trust.json"
        self.trust.write_text(json.dumps({"anastasis-reviewer": {
            "role": "human", "public_key": "reviewer.pub"}}))
        self.output = self.base / "bundle.json"
        self.args = ["--root", str(self.root), "--trust", str(self.trust),
                     "--private-key", str(self.key), "--output", str(self.output),
                     "--task", "FIX-001-01", "--task", "FIX-001-03"]
        self.state = ({"title": "test", "verification": "independent",
                       "worker": "codex", "acceptance": []},
                      [{"id": "AC1", "pass": True}], {"evidence.json": "abc"})

    def test_enter_attests_selected_batch_once(self):
        with patch.object(batch.sys.stdin, "isatty", return_value=True), \
             patch("builtins.input", return_value="") as prompt, \
             patch.object(batch, "snapshot", return_value=self.state), \
             patch.object(batch, "call", return_value={"payload": {}, "signature": "test"}) as sign:
            self.assertEqual(batch.main(self.args), 0)
        self.assertEqual(prompt.call_count, 1)
        self.assertEqual(sign.call_count, 2)
        self.assertEqual(len(json.loads(self.output.read_text())["receipts"]), 2)
        self.assertEqual(self.output.stat().st_mode & 0o077, 0)

    def test_cancel_does_not_sign_or_write(self):
        with patch.object(batch.sys.stdin, "isatty", return_value=True), \
             patch("builtins.input", return_value="q"), \
             patch.object(batch, "snapshot", return_value=self.state), \
             patch.object(batch, "call") as sign:
            batch.main(self.args)
        sign.assert_not_called()
        self.assertFalse(self.output.exists())

    def test_changed_evidence_does_not_sign(self):
        changed = (self.state[0], self.state[1], {"evidence.json": "changed"})
        with patch.object(batch.sys.stdin, "isatty", return_value=True), \
             patch("builtins.input", return_value=""), \
             patch.object(batch, "snapshot", side_effect=[self.state, self.state, changed]), \
             patch.object(batch, "call") as sign:
            with self.assertRaisesRegex(ValueError, "changed after review"):
                batch.main(self.args)
        sign.assert_not_called()
        self.assertFalse(self.output.exists())

    def test_key_and_path_protection(self):
        self.assertEqual(batch.private_file(self.key, self.root), self.key)
        self.key.chmod(0o644)
        with self.assertRaises(ValueError):
            batch.private_file(self.key, self.root)
        with self.assertRaises(ValueError):
            batch.inside(self.root, "../reviewer.key")

    def test_product_selection_excludes_protocol_and_test_tasks(self):
        for ident in ["FIX-001-01", "QBE-001", "APQA-001", "ECJA-021"]:
            self.assertTrue(batch.product_id(ident))
        for ident in ["QA-98001", "QA-0201", "../FIX-001-01"]:
            self.assertFalse(batch.product_id(ident))

    def test_noninteractive_cannot_sign(self):
        with patch.object(batch.sys.stdin, "isatty", return_value=False), \
             patch.object(batch, "call") as sign:
            with self.assertRaisesRegex(ValueError, "interactive"):
                batch.main(self.args)
        sign.assert_not_called()

    def test_readiness_requires_no_key_or_terminal_and_never_signs(self):
        report = {"readyForReview": False, "attestationPerformed": False}
        with patch.object(batch.sys.stdin, "isatty", return_value=False), \
             patch.object(batch, "checkpoint_readiness", return_value=report) as inspect, \
             patch.object(batch, "call") as sign:
            result = batch.main(["--root", str(self.root), "--check-readiness"])
        self.assertEqual(result, 1)
        inspect.assert_called_once_with(self.root.resolve(), None)
        sign.assert_not_called()

    def test_readiness_separates_blocked_stale_and_reviewable(self):
        ids = ["FIX-%03d-01" % i for i in range(1, 93)]
        config = self.root / "config"
        tasks = self.root / ".backlog/tasks"
        config.mkdir()
        tasks.mkdir(parents=True)
        (config / "product-checkpoints.json").write_text(json.dumps({
            "checkpoints": [{"id": ident} for ident in ids]}))
        statuses = [{"id": "QA-0201", "status": "done", "effective": "done"}]
        for ident in ids:
            (tasks / (ident + ".json")).write_text(json.dumps({
                "id": ident, "required": True, "verification": "independent",
                "depends_on": ["QA-0201"]}))
            statuses.append({"id": ident, "status": "awaiting_verification",
                             "effective": "awaiting_verification"})
        statuses[1].update(status="done", effective="done")
        statuses[2].update(status="done", effective="stale")
        statuses[3].update(status="blocked", effective="blocked")
        statuses[4].update(status="open", effective="waiting")
        statuses[5].update(status="awaiting_verification", effective="awaiting_verification")
        task = tasks / (ids[4] + ".json")
        data = json.loads(task.read_text())
        data["depends_on"] = ["QA-UNKNOWN"]
        task.write_text(json.dumps(data))

        def observe(root, trust, *args):
            if args == ("status",):
                return statuses
            if args == ("check", ids[5]):
                raise ValueError("invalid evidence")
            return {"checks": [{"pass": True}]}

        with patch.object(batch, "call", side_effect=observe):
            report = batch.checkpoint_readiness(self.root)
        self.assertEqual(report["total"], 92)
        self.assertFalse(report["readyForReview"])
        self.assertFalse(report["attestationPerformed"])
        self.assertEqual([r["decision"] for r in report["checkpoints"][:6]],
                         ["verified", "stale", "blocked", "implementation_required",
                          "prerequisite_required", "evidence_required"])
        self.assertEqual(report["counts"]["review_required"], 86)

    def test_readiness_rejects_inventory_mismatch(self):
        config = self.root / "config"
        config.mkdir()
        (config / "product-checkpoints.json").write_text(json.dumps({
            "checkpoints": [{"id": "FIX-001-01"}]}))
        with self.assertRaisesRegex(ValueError, "complete set"):
            batch.checkpoint_readiness(self.root)

    def test_failed_check_is_observable_but_cannot_be_reviewed(self):
        protocol = self.root / ".backlog/backlog.py"
        protocol.parent.mkdir()
        protocol.write_text(
            'import json, sys\n'
            'print(json.dumps({"checks": [{"id": "AC1", "pass": False}]}))\n'
            'sys.exit(1)\n')
        result = batch.call(self.root, None, "check", "FIX-001-01")
        self.assertFalse(result["checks"][0]["pass"])
        task = self.root / ".backlog/tasks/FIX-001-01.json"
        task.parent.mkdir()
        task.write_text(json.dumps({"status": "awaiting_verification",
                                    "verification": "independent", "worker": "worker"}))
        with self.assertRaisesRegex(ValueError, "acceptance check failed"):
            batch.snapshot(self.root, None, "FIX-001-01", "reviewer")

    def test_final_checkpoint_gate_requires_every_verified_prerequisite(self):
        ids = ["FIX-%03d-01" % i for i in range(1, 93)]
        config = self.root / "config"
        tasks = self.root / ".backlog/tasks"
        config.mkdir()
        tasks.mkdir(parents=True)
        (config / "product-checkpoints.json").write_text(json.dumps({
            "checkpoints": [{"id": ident} for ident in ids]}))
        statuses = [{"id": "QA-0201", "status": "done", "effective": "done"}]
        for ident in ids:
            (tasks / (ident + ".json")).write_text(json.dumps({
                "id": ident, "required": True, "verification": "independent",
                "depends_on": ["QA-0201"]}))
            statuses.append({"id": ident, "status": "awaiting_verification",
                             "effective": "awaiting_verification"})
        with patch.object(batch, "call", return_value=statuses):
            self.assertEqual(batch.final_checkpoint_ids(self.root, self.trust), ids)
            statuses[1]["status"] = "open"
            with self.assertRaisesRegex(ValueError, "not ready"):
                batch.final_checkpoint_ids(self.root, self.trust)
            statuses[1]["status"] = "awaiting_verification"
            statuses[0]["effective"] = "stale"
            with self.assertRaisesRegex(ValueError, "prerequisite"):
                batch.final_checkpoint_ids(self.root, self.trust)
            statuses[0]["effective"] = "done"
            statuses[1].update(status="done", effective="stale")
            with self.assertRaisesRegex(ValueError, "not ready"):
                batch.final_checkpoint_ids(self.root, self.trust)

    def test_final_finish_rechecks_evidence_and_rejects_incomplete_batch(self):
        state = ({"revision": 4}, [{"id": "AC1", "pass": True}], {"file": "hash"})
        states = {"FIX-001-01": batch.fingerprint(state)}
        with self.assertRaisesRegex(ValueError, "Incomplete"):
            batch.finish_reviewed(self.root, self.trust, "reviewer", list(states), states, [])
        changed = (state[0], state[1], {"file": "changed"})
        with patch.object(batch, "snapshot", return_value=changed), \
             patch.object(batch, "call") as finish:
            with self.assertRaisesRegex(ValueError, "changed after review"):
                batch.finish_reviewed(self.root, self.trust, "reviewer",
                                      list(states), states, [{"signature": "test"}])
        finish.assert_not_called()
        with patch.object(batch, "snapshot", return_value=state), \
             patch.object(batch, "call", return_value={"status": "done"}) as finish:
            batch.finish_reviewed(self.root, self.trust, "reviewer",
                                  list(states), states, [{"signature": "test"}])
        self.assertEqual(finish.call_args.args[2:4], ("finish", "FIX-001-01"))


if __name__ == "__main__":
    unittest.main()
