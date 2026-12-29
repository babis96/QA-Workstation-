from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".backlog"))
from prompter import selection

COHORT = dict(profile_version="p1", task_class="code", tool_mode="local",
              risk="medium", language="en", split="heldout")


def rows(n=40):
    return [dict(COHORT, task_id="T"+str(i), spec_hash="a"*64, variant=v, template_version=v+"-v1",
                 actual_input=100 if v=="base" else 60, actual_output=10,
                 verdict="verified_success", category="submitted")
            for i in range(n) for v in ("base", "candidate")]


class SelectionTests(unittest.TestCase):
    def test_promotion_gates(self):
        sparse = selection.decide(rows(2), baseline="base", candidate="candidate", cohort=COHORT)
        self.assertFalse(sparse["eligible"])
        result = selection.decide(rows(100), baseline="base", candidate="candidate",
                                  cohort=COHORT, tolerance=0.25)
        self.assertTrue(result["eligible"])
        bad = rows(100)
        bad[1]["verdict"] = "verified_failure"
        for r in bad:
            if r["variant"] == "candidate":
                r["verdict"] = "verified_failure"
        self.assertFalse(selection.decide(bad, baseline="base", candidate="candidate",
                                          cohort=COHORT, tolerance=0.25)["eligible"])

    def test_baseline_rollback(self):
        data = rows(100)
        data[1]["category"] = "safety_violation"
        result = selection.decide(data, baseline="base", candidate="candidate", cohort=COHORT)
        self.assertEqual(result["reason"], "SAFETY_OR_HIGH_RISK")
        self.assertEqual(selection.approved_variant(result, None, lambda *x: True), "base")
        good = selection.decide(rows(100), baseline="base", candidate="candidate",
                                cohort=COHORT, tolerance=0.25)
        self.assertEqual(selection.approved_variant(good, None, lambda *x: False), "base")
        self.assertEqual(selection.approved_variant(good, "approved", lambda *x: True), "candidate")
        drift = rows(100)
        drift[0]["template_version"] = "base-v2"
        self.assertEqual(selection.decide(drift, baseline="base", candidate="candidate",
                                          cohort=COHORT)["reason"], "TEMPLATE_VERSION_DRIFT")
