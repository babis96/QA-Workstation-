"""Check archived CI receipts and reject common forms of corruption."""
import copy
import json
import unittest

from lib.ci_receipt_archive import DEFAULT, validate_archive


class ArchivedReceipts(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.archive = json.loads(DEFAULT.read_text())

    def test_recorded_receipts_match_git_objects(self):
        result = validate_archive(self.archive)
        self.assertEqual(result["runId"], 52334975825)
        self.assertEqual(result["mandatorySuites"], 42)
        self.assertEqual(result["mandatoryNames"], 126)

    def test_all_archives_match_their_pinned_git_objects(self):
        paths = sorted(DEFAULT.parent.glob("PRODUCT-CI-*.json"))
        self.assertIn(DEFAULT.parent / "PRODUCT-CI-7588c57.json", paths)
        runs = set()
        for path in paths:
            with self.subTest(path=path.name):
                result = validate_archive(json.loads(path.read_text()))
                self.assertNotIn(result["runId"], runs)
                runs.add(result["runId"])

    def test_rejects_modified_mandatory_receipt(self):
        changed = copy.deepcopy(self.archive)
        changed["primaryMandatory"]["reports"][0]["names"].pop()
        with self.assertRaises(ValueError):
            validate_archive(changed)

    def test_rejects_modified_scoped_receipt(self):
        changed = copy.deepcopy(self.archive)
        changed["scopedIndependent"]["report"]["reports"][0]["tapSha256"] = "0" * 64
        with self.assertRaisesRegex(ValueError, "ARCHIVE_SCOPED_RECEIPT"):
            validate_archive(changed)

    def test_rejects_wrong_tree_and_output_digest(self):
        for field in ("tree", "output"):
            with self.subTest(field=field):
                changed = copy.deepcopy(self.archive)
                if field == "tree":
                    changed["independentSummary"]["tree"] = "0" * 40
                else:
                    changed["outputExecution"]["independent"] = "0" * 64
                with self.assertRaises(ValueError):
                    validate_archive(changed)


if __name__ == "__main__":
    unittest.main()
