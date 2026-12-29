from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".backlog"))
from prompter import budget, context, profiles


class BudgetTests(unittest.TestCase):
    def test_budget_rejects_exhaustion_and_spend(self):
        p = profiles.resolve_profile("local", "offline-fixture", "v1")
        limits = dict(output_tokens=100, margin=20, task_remaining=1000,
                      provider_remaining=1000, attempt_limit=1000)
        self.assertGreater(budget.plan_budget({"x": "hello"}, p, **limits)["total_reserved"], 120)
        for override in ({"provider_remaining": 0}, {"spend_minor": 1}, {"output_tokens": -1}):
            with self.assertRaises(budget.BudgetError):
                budget.plan_budget({"x": "hello"}, p, **(limits | override))

    def test_context_is_bounded_and_authorized(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "doc.txt").write_text("one\ntwo\n")
            declared = [{"path": "doc.txt"}]
            x = context.select_excerpt(root, declared, "doc.txt", 2, 2, "a"*40)
            self.assertEqual(x["text"], "two\n")
            for path in ("../doc.txt", ".env", "other.txt"):
                with self.assertRaises(ValueError):
                    context.select_excerpt(root, declared, path, 1, 1, "a"*40)
            (root / "doc.txt").write_text("password=abcdefghijklmnop\n")
            with self.assertRaisesRegex(ValueError, "SECRET"):
                context.select_excerpt(root, declared, "doc.txt", 1, 1, "a"*40)

    def test_optional_context_is_removed_without_truncating_contract(self):
        p = profiles.resolve_profile("local", "offline-fixture", "v1")
        xs = [{"path": "a", "lines": [1, 1], "optional": True, "priority": 1, "text": "x"*2000}]
        compile_payload = lambda items: {"payload": {"contract": "mandatory", "items": items}}
        package, _, kept = budget.fit_context(compile_payload, xs, p, output_tokens=10, margin=0,
                                             task_remaining=500, provider_remaining=500, attempt_limit=500)
        self.assertEqual(kept, [])
        self.assertEqual(package["payload"]["contract"], "mandatory")
