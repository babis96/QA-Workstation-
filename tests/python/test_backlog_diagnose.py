import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[2]
SPEC = importlib.util.spec_from_file_location("qa_diagnose", ROOT / "scripts/backlog-diagnose.py")
diag = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(diag)


class DiagnosticTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.project = diag.bp.Project(ROOT)
        cls.tasks = cls.project.load()
        cls.result = diag.diagnose(cls.project, cls.tasks, now=1)

    def test_gate_and_dependency_are_explained(self):
        # Exercise the pending-verification state even after the real gate is signed.
        tasks = copy.deepcopy(self.tasks)
        tasks["QA-0202"]["status"] = "awaiting_verification"
        result = diag.diagnose(self.project, tasks, now=1)
        rows = {r["id"]: r for r in result["tasks"]}
        self.assertIn("VERIFIER_REQUIRED_INDEPENDENT", rows["QA-0202"]["blockers"])
        self.assertIn("DEPENDENCY:QA-0202", rows["FIX-002-01"]["blockers"])
        self.assertFalse(rows["FIX-002-01"]["eligible"])
        self.assertIn({"id": "QA-0202", "status": "awaiting_verification"},
                      rows["FIX-002-01"]["dependencies"])
        self.assertNotIn("lease", rows["QA-0202"])

    def test_trust_configuration_is_passed_to_context(self):
        trust = Path("/example/trust.json")
        with patch.object(diag.bp, "Context", wraps=diag.bp.Context) as context:
            diag.diagnose(self.project, self.tasks, now=1, trust_path=trust)
        self.assertEqual(context.call_args.kwargs["trust_path"], trust)

    def test_selection_matches_scheduler_order(self):
        eligible = self.result["eligible"]
        self.assertEqual(len(eligible), len(set(eligible)))
        self.assertEqual(set(eligible), {r["id"] for r in self.result["tasks"] if r["eligible"]})
        self.assertEqual(set(eligible), {i for i, t in self.tasks.items()
                         if diag.bp.Context(self.project, self.tasks, now=1).state(t) == "ready"})
        self.assertEqual(eligible, sorted(eligible, key=lambda i: (
            self.tasks[i]["priority"], -self.tasks[i]["level"], i)))

    def test_permissions_and_budget_validation(self):
        for kwargs in ({"capability": 4}, {"budget": -1}, {"currency": "eur"}, {"actions": {"publish-all"}}):
            with self.assertRaises(diag.bp.Error):
                diag.diagnose(self.project, self.tasks, **kwargs)
        restricted = diag.diagnose(self.project, self.tasks, capability=0, actions={"read"}, now=1)
        self.assertEqual(restricted["eligible"], [])

    def test_cli_selected_and_unknown_task(self):
        script = str(ROOT / "scripts/backlog-diagnose.py")
        result = subprocess.run([sys.executable, script, "--id", "QA-0202"], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout)["id"], "QA-0202")
        result = subprocess.run([sys.executable, script, "--id", "QA-9999"], capture_output=True, text=True)
        self.assertEqual(result.returncode, 2)


if __name__ == "__main__":
    unittest.main()
