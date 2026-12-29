import copy
import importlib.util
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("prompter_compiler", ROOT / ".backlog/prompter/compiler.py")
compiler = importlib.util.module_from_spec(spec)
spec.loader.exec_module(compiler)


def fixture():
    task = json.loads((ROOT / ".backlog/tasks/QA-0401.json").read_text())
    task.update(status="open", revision=10, lease=None)
    auth = dict(task_id=task["id"], revision=10, spec_hash=compiler.specification_hash(task),
                state="ready", allowed_actions=["read", "edit", "test"], capability=3)
    return task, auth


class CompilerTests(unittest.TestCase):
    def test_contract_preserved(self):
        task, auth = fixture()
        package = compiler.compile_task(task, auth)
        body = json.loads(package["payload"]["messages"][1]["content"])
        for field in compiler.CONTRACT_FIELDS:
            self.assertEqual(body["task"][field], task[field])
        self.assertFalse(package["manifest"]["dispatchable"])

    def test_deterministic_compile_and_hash(self):
        task, auth = fixture()
        a = compiler.compile_task(task, auth)
        b = compiler.compile_task(copy.deepcopy(task), copy.deepcopy(auth))
        self.assertEqual(a, b)
        self.assertEqual(a["manifest"]["payload_hash"], compiler.digest(a["payload"]))
        self.assertEqual(a["manifest_hash"], compiler.digest(a["manifest"]))

    def test_stale_and_ineligible_rejected(self):
        task, auth = fixture()
        task["revision"] += 1
        with self.assertRaisesRegex(compiler.CompileError, "STALE"):
            compiler.compile_task(task, auth)
        task["revision"] -= 1
        auth["state"] = "blocked"
        with self.assertRaisesRegex(compiler.CompileError, "INELIGIBLE"):
            compiler.compile_task(task, auth)

    def test_lease_and_secrets_never_exported(self):
        task, auth = fixture()
        task["lease"] = {"token": "private-lease-value"}
        task["instructions"] = ["copy private-lease-value"]
        auth["spec_hash"] = compiler.specification_hash(task)
        with self.assertRaisesRegex(compiler.CompileError, "SECRET"):
            compiler.compile_task(task, auth)


if __name__ == "__main__":
    unittest.main()
