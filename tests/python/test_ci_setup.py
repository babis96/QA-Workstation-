"""Offline checks for bounded CI dependency setup."""
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
SCRIPT = ROOT / "scripts/qa-ci-setup.sh"


class CiSetupTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.bin = self.root / "bin"
        self.bin.mkdir()
        self.log = self.root / "calls"
        playwright = self.root / "node_modules/.bin/playwright"
        playwright.parent.mkdir(parents=True)
        program = ('#!/bin/sh\n'
                   'printf "%s\\n" "$(basename "$0") $*" >> "$CALLS"\n'
                   'if [ -n "${FAIL_TOOL:-}" ] && [ "$(basename "$0")" = "$FAIL_TOOL" ]; '
                   'then exit 37; fi\n')
        for file in [self.bin / "npm", self.bin / "sudo", playwright]:
            file.write_text(program)
            file.chmod(0o755)
        parser_setup = self.root / "scripts/qa-pdf-parser-setup.sh"
        parser_setup.parent.mkdir(parents=True)
        parser_setup.write_text(program)
        parser_setup.chmod(0o755)
        self.env = {**os.environ, "PATH": str(self.bin) + ":/usr/bin:/bin", "CALLS": str(self.log)}

    def run_stage(self, stage, fail=""):
        return subprocess.run(["bash", str(SCRIPT), stage], cwd=self.root,
                              env={**self.env, "FAIL_TOOL": fail},
                              capture_output=True, text=True, timeout=15)

    def test_all_stages_use_expected_commands(self):
        for stage in ("npm", "system", "browsers"):
            self.assertEqual(self.run_stage(stage).returncode, 0)
        calls = self.log.read_text().splitlines()
        self.assertEqual(len(calls), 5)
        self.assertIn("npm ci --ignore-scripts --no-audit --no-fund", calls)
        self.assertTrue(any(c.strip() == "qa-pdf-parser-setup.sh" for c in calls))
        self.assertTrue(any("playwright install-deps chromium firefox webkit" in c for c in calls))
        self.assertTrue(any("apt-get" in c and "poppler-utils fonts-noto-core" in c for c in calls))
        self.assertTrue(any("playwright install --no-progress chromium firefox webkit" in c for c in calls))
        self.assertFalse(any("apt-get" in c and "update" in c for c in calls))

    def test_failure_stops_the_stage(self):
        r = self.run_stage("system", fail="playwright")
        self.assertEqual(r.returncode, 37)
        self.assertEqual(len(self.log.read_text().splitlines()), 1)

    def test_parser_setup_failure_stops_npm_stage(self):
        result = self.run_stage("npm", fail="qa-pdf-parser-setup.sh")
        self.assertEqual(result.returncode, 37)
        self.assertEqual(len(self.log.read_text().splitlines()), 2)

    def test_unknown_stage_does_not_run_tools(self):
        self.assertEqual(self.run_stage("unknown").returncode, 2)
        self.assertFalse(self.log.exists())

    def test_workflow_requires_all_stages(self):
        workflow = (ROOT / ".github/workflows/product-free-verification.yml").read_text()
        positions = [workflow.index("bash scripts/qa-ci-setup.sh " + s)
                     for s in ("npm", "system", "browsers")]
        self.assertEqual(positions, sorted(positions))
        self.assertIn("cancel-in-progress: false", workflow)
        self.assertIn("group: product-verification-${{ github.run_id }}", workflow)
        self.assertIn("timeout --signal=TERM --kill-after=20s", SCRIPT.read_text())


if __name__ == "__main__":
    unittest.main()
