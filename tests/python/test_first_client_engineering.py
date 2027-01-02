import copy
import importlib.util
import json
from pathlib import Path
import unittest
from unittest.mock import patch

from lib.first_client_engineering import (evaluate_report, read_scope, required_checks,
                                           valid_result, MANDATORY, NATIVE, native_windows_observation)

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("native_backlog", ROOT / ".backlog/backlog.py")
backlog = importlib.util.module_from_spec(spec)
spec.loader.exec_module(backlog)


class EngineeringTests(unittest.TestCase):
    def test_review_contracts_are_complete_for_all_groups(self):
        project = backlog.Project(ROOT)
        ctx = backlog.Context(project, project.load())
        for phase in "ABCDEF":
            review = json.loads((ROOT / f".backlog/reviews/{phase}.json").read_text())
            ctx.validate_phase_review(review, phase)
        for group in range(1, 9):
            name = f"{group:03d}"
            review = json.loads((ROOT / f".backlog/reviews/FIX-{name}.json").read_text())
            ctx.validate_checkpoint_review(review, name)

    def test_scope_keeps_all_original_unmatched_ids_visible(self):
        scope = read_scope(ROOT)
        missing = {i for p in scope["packages"].values() for i in p["originalUnmatched"]}
        self.assertEqual(missing, set(scope["witnesses"]))
        for witness in scope["witnesses"].values():
            self.assertIn(witness["check"], required_checks(scope))
            self.assertTrue(witness["name"])

    def test_report_rejects_stale_skipped_or_diagnostic_observations(self):
        scope = read_scope(ROOT)
        row = {"status": "PASS", "exit": 0, "tests": 1, "skipped": 0, "todo": 0,
               "outputSha256": "a" * 64, "witnesses": [w["name"] for w in scope["witnesses"].values()]}
        report = {"schema": 1, "sourceFingerprint": "f" * 64, "scopeSha256": "s" * 64,
                  "environment": "pinned", "checks": {c: copy.deepcopy(row) for c in required_checks(scope)}}
        report["checks"][NATIVE] = native_windows_observation(ROOT)
        with patch("lib.first_client_engineering.native_windows_observation", return_value=report["checks"][NATIVE]), \
             patch("lib.first_client_engineering.source_fingerprint", return_value="f" * 64), \
             patch("lib.first_client_engineering.digest", return_value="s" * 64):
            self.assertEqual(evaluate_report(ROOT, scope, report)["status"], "PREPARED")
            for change in ({"environment": "diagnostic"}, {"sourceFingerprint": "b" * 64}):
                self.assertEqual(evaluate_report(ROOT, scope, {**report, **change})["status"], "NO_GO")
            for key, value in (("skipped", 1), ("todo", 1), ("tests", 0), ("exit", 1)):
                bad = copy.deepcopy(report)
                bad["checks"][MANDATORY][key] = value
                self.assertEqual(evaluate_report(ROOT, scope, bad)["status"], "NO_GO")
            bad = copy.deepcopy(report)
            del bad["checks"][next(iter(bad["checks"]))]
            self.assertEqual(evaluate_report(ROOT, scope, bad)["status"], "NO_GO")

    def test_non_pass_results_never_qualify(self):
        for row in (None, {}, {"status": "PASS", "exit": False},
                    {"status": "SKIPPED", "exit": 0, "tests": 1, "skipped": 1, "todo": 0,
                     "outputSha256": "a" * 64}):
            self.assertFalse(valid_result(row))
