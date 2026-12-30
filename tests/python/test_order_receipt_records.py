import base64
import copy
import gzip
import hashlib
import importlib.util
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("receipt_records", ROOT / "scripts/verify-order-receipt-records.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def fixture():
    scope = {"tenantId": "tenant_a", "orderId": "order_a", "runId": "run_a"}
    pdf = {"el": "a" * 64, "en": "b" * 64}
    actual = [{"engine": engine, "status": "expected", "findings": []}
              for engine in ("chromium", "firefox", "webkit")]
    body = {"synthetic": True, "scope": scope, "outcomes": [
        {"engine": r["engine"], "status": r["status"], "modelFindings": []} for r in actual],
        "files": {"premium-el.pdf": pdf["el"], "premium-en.pdf": pdf["en"]}}
    raw = json.dumps(body).encode()
    return {"scenario": "scenario_a", "scope": scope, "expected": {"status": "expected", "findings": []},
            "actual": actual, "printed": pdf, "receipt": hashlib.sha256(raw).hexdigest(),
            "receiptGzip": base64.b64encode(gzip.compress(raw)).decode()}


class OrderReceiptTests(unittest.TestCase):
    def test_exact_receipt_and_pdf_binding(self):
        self.assertEqual(module.verify([fixture()], expected_count=1), 1)

    def test_digest_scope_pdf_and_outcome_tampering(self):
        for mutate in (
            lambda r: r.update(receipt="0" * 64),
            lambda r: r["scope"].update(orderId="another"),
            lambda r: r["printed"].update(el="c" * 64),
            lambda r: r["actual"][0].update(status="unexpected"),
            lambda r: r.update(receiptGzip="not-base64"),
        ):
            row = copy.deepcopy(fixture())
            mutate(row)
            with self.assertRaises((ValueError, KeyError)):
                module.verify([row], expected_count=1)

    def test_duplicates_and_trailing_compressed_data_are_rejected(self):
        row = fixture()
        with self.assertRaises(ValueError):
            module.verify([row, row], expected_count=2)
        row["receiptGzip"] = base64.b64encode(base64.b64decode(row["receiptGzip"]) + b"extra").decode()
        with self.assertRaises(ValueError):
            module.verify([row], expected_count=1)


if __name__ == "__main__":
    unittest.main()
