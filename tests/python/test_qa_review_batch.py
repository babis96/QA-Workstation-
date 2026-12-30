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
