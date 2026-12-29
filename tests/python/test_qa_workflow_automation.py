"""Check that scheduled demo tests cannot publish or contact recipients."""
import re
import unittest
from pathlib import Path


WORKFLOW = Path(__file__).resolve().parents[2] / '.github/workflows/qa.yml'


class QaWorkflowSideEffects(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = WORKFLOW.read_text(encoding='utf-8-sig')
        cls.steps = re.split(r'^      - name: ', cls.source, flags=re.MULTILINE)

    def test_external_side_effects_require_manual_opt_in(self):
        gates = {
            'git push': 'inputs.publish_report',
            'gh issue create': 'inputs.manage_issues',
            'gh issue comment': 'inputs.manage_issues',
            'gh issue close': 'inputs.manage_issues',
            'api.telegram.org': 'inputs.send_notifications',
            '"$DISCORD"': 'inputs.send_notifications',
        }
        for action, permission in gates.items():
            with self.subTest(action=action):
                matches = [step for step in self.steps if action in step]
                self.assertEqual(len(matches), 1)
                self.assertIn("github.event_name == 'workflow_dispatch'", matches[0])
                self.assertIn(permission, matches[0])
        for key in ('publish_report', 'manage_issues', 'send_notifications'):
            self.assertRegex(self.source, rf'{key}:\n(?:[^\n]*\n)*?\s+default: false')
        self.assertNotIn('git pull --rebase -X theirs', self.source)

    def test_demo_test_is_still_automatic(self):
        self.assertRegex(self.source, r'(?m)^  push:\n\s+branches: \[main\]')
        self.assertIn("- cron: '0 3 * * *'", self.source)
        self.assertIn("npx playwright test '.*\\.spec\\.(ts|mjs)$'", self.source)
        self.assertIn('node-version: 24', self.source)
        self.assertIn('QA_PRIVATE_LEGACY_OUTPUT_ROOT: ${{ runner.temp }}/qa-demo-triage', self.source)
        self.assertIn("if: steps.t.outcome == 'failure'\n        run: exit 1", self.source)


if __name__ == '__main__':
    unittest.main()
