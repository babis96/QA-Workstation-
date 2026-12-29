from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".backlog"))
from prompter import profiles


class ProfileTests(unittest.TestCase):
    def test_profile_eligibility(self):
        p = profiles.resolve_profile("local", "offline-fixture", "v1")
        task = {"required_capability": 2, "permissions": ["read", "edit", "test"]}
        self.assertTrue(profiles.require_eligible(task, p, tool_mode="local", task_class="code"))
        with self.assertRaisesRegex(ValueError, "INELIGIBLE"):
            profiles.require_eligible(task, p, tool_mode="none", task_class="code")

    def test_unknown_model_fallback(self):
        p = profiles.resolve_profile("local", "offline-fixture", "v2")
        self.assertEqual(p["capability"], 0)
        self.assertEqual(p["actions"], ["read"])
        with self.assertRaisesRegex(ValueError, "INELIGIBLE"):
            profiles.require_eligible({"required_capability": 2, "permissions": ["edit"]}, p,
                                      tool_mode="local", task_class="code")
