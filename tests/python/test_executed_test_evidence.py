import copy
import json
import unittest
from pathlib import Path
from lib.executed_test_evidence import validate_bindings

ROOT = Path(__file__).resolve().parents[2]


class ExecutedTestEvidenceTests(unittest.TestCase):
    def setUp(self):
        def read(name):
            return json.loads((ROOT / "config" / name).read_text(encoding="utf-8"))
        self.mapping = read("product-executed-test-evidence.json")
        self.trace = read("product-implementation-trace.json")
        self.requirements = read("product-traceability.json")["requirements"]
        self.manifest = read("product-mandatory-gates.json")
        # These synthetic names test the binding validator. CI supplies the actual verified receipt.
        self.receipt = {"reports": [{"file": s["file"], "names": list(s["requiredNames"])}
                                    for s in self.manifest["suites"]]}

    def validate(self):
        return validate_bindings(ROOT, self.mapping, self.trace, self.requirements, self.manifest, self.receipt)

    def test_explicit_bindings_match_sources(self):
        result = self.validate()
        self.assertEqual(result["requirements"], 41)
        self.assertEqual(result["bindings"], 43)

    def test_missing_execution_and_changed_source_links_fail_closed(self):
        saved = copy.deepcopy(self.receipt)
        row = self.mapping["rows"][0]
        report = next(r for r in self.receipt["reports"] if r["file"] == row["test"]["path"])
        report["names"].remove(row["test"]["name"])
        with self.assertRaisesRegex(ValueError, "EVIDENCE_TEST_NOT_EXECUTED"):
            self.validate()
        self.receipt = saved
        self.mapping["rows"][0]["caller"]["line"] += 1
        with self.assertRaisesRegex(ValueError, "EVIDENCE_TRACE_LINK"):
            self.validate()

    def test_duplicate_and_missing_bindings_fail_closed(self):
        self.mapping["rows"].append(copy.deepcopy(self.mapping["rows"][0]))
        with self.assertRaisesRegex(ValueError, "EVIDENCE_DUPLICATE_BINDING"):
            self.validate()
        self.mapping["rows"].pop()
        self.mapping["rows"].pop()
        with self.assertRaisesRegex(ValueError, "EVIDENCE_BINDING_COVERAGE"):
            self.validate()


if __name__ == "__main__":
    unittest.main()
