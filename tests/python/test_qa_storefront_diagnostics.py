import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
SPEC = importlib.util.spec_from_file_location("storefront_diagnostics", ROOT / "scripts/qa-storefront-diagnostics.py")
diagnostics = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(diagnostics)


class StorefrontDiagnosticsTests(unittest.TestCase):
    def test_only_allowed_failure_categories_are_reported(self):
        report = {"rows": [{"id": "ECJA-T012", "projects": [
            {"engine": "firefox", "status": "failed", "reason": "BACK_CONTEXT"},
            {"engine": "webkit", "status": "blocked", "reason": "BROWSER_UNAVAILABLE"},
            {"engine": "chromium", "status": "failed", "reason": "/private/secret"}]}]}
        self.assertEqual(diagnostics.summarize(report)["failures"], [
            {"case": "ECJA-T012", "engine": "firefox", "status": "failed", "reason": "BACK_CONTEXT"},
            {"case": "ECJA-T012", "engine": "webkit", "status": "blocked", "reason": "BROWSER_UNAVAILABLE"},
            {"case": "ECJA-T012", "engine": "chromium", "status": "failed", "reason": "CONTRACT_MISMATCH"}])

    def test_malformed_and_oversized_input_cannot_leak_values(self):
        report = {"rows": [{"id": "/private/secret", "projects": []},
                           {"id": "ECJA-T001", "projects": [{"engine": [], "status": "failed"},
                                                            {"engine": "firefox", "status": "failed", "reason": []}]}]}
        self.assertEqual(diagnostics.summarize(report)["failures"][0]["reason"], "CONTRACT_MISMATCH")
        self.assertEqual(diagnostics.summarize(None), {"error": "STOREFRONT_REPORT_UNAVAILABLE"})
        self.assertEqual(diagnostics.summarize({"rows": [{}] * 1000}),
                         {"error": "STOREFRONT_REPORT_UNAVAILABLE"})
