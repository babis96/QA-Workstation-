import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".backlog"))
from prompter import integration, profiles


class IntegrationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        base = self.root / ".backlog"
        (base / "tasks").mkdir(parents=True)
        for file in ("backlog.py", "task.schema.json"):
            shutil.copy(ROOT / ".backlog" / file, base / file)
        for ident in ("QA-0000", "QA-0008", "QA-0401"):
            task = json.loads((ROOT / ".backlog/tasks" / (ident + ".json")).read_text())
            if ident == "QA-0008":
                task["required"] = True
            if ident == "QA-0401":
                task.update(status="open", revision=1, worker=None, lease=None, result=None, events=[{"at": 1, "actor": "fixture", "action": "add", "detail": "Test fixture"}])
            (base / "tasks" / (ident + ".json")).write_text(json.dumps(task))
        self.bp = integration.protocol(self.root)
        self.project = self.bp.Project(self.root)
        self.profile = profiles.resolve_profile("local", "offline-fixture", "v1")
        self.opts = dict(profile=self.profile, tool_mode="local", task_class="code",
                         actions=("read", "edit", "test"),
                         limits=dict(output_tokens=100, margin=20, task_remaining=32768,
                                     provider_remaining=32768, attempt_limit=32768))

    def tearDown(self):
        self.temp.cleanup()

    def claim(self):
        proc = subprocess.run([sys.executable, str(self.root / ".backlog/backlog.py"),
                               "--root", str(self.root), "claim", "QA-0401", "--rev", "1",
                               "--actor", "worker", "--capability", "3", "--actions", "read,edit,test"],
                              capture_output=True, text=True, check=True)
        return json.loads(proc.stdout)["lease"]["token"]

    def test_dispatch_binding(self):
        preview = integration.prepare(self.root, "QA-0401", **self.opts)
        self.assertFalse(preview["manifest"]["dispatchable"])
        token = self.claim()
        calls = []
        def reserve(key, budget):
            calls.append((key, budget))
            return {"reservation_id": "r1", "new": len(calls) == 1}
        options = dict(self.opts, actor="worker", lease_token=token, attempt_id="attempt1")
        package = integration.reserve_dispatch(self.root, "QA-0401", reserve=reserve, **options)
        self.assertEqual(package["manifest"]["reservation"], "r1")
        self.assertNotIn(token, json.dumps(package))
        with self.assertRaisesRegex(ValueError, "DUPLICATE"):
            integration.reserve_dispatch(self.root, "QA-0401", reserve=reserve, **options)
        with self.assertRaises(Exception):
            integration.prepare(self.root, "QA-0401", **dict(options, lease_token="wrong"))
        self.assertEqual(calls[0][0], calls[1][0])

    def test_verification_required(self):
        task = self.project.load()["QA-0401"]
        result = dict(status="submitted", summary="local result", artifacts=task["outputs"], checks=["AC1"])
        normalized = integration.normalize_result(result, task)
        self.assertEqual(normalized["verification"], "pending")
        self.assertEqual(self.project.load()["QA-0401"]["status"], "open")
        with self.assertRaises(ValueError):
            integration.normalize_result(dict(result, status="verified_success"), task)
        with self.assertRaises(ValueError):
            integration.normalize_result(dict(result, artifacts=["../escape"]), task)


if __name__ == "__main__":
    unittest.main()
