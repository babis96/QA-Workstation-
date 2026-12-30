import copy
import unittest
from unittest.mock import patch

from scripts import audit_fix_completion as audit


class FixCompletionAuditTests(unittest.TestCase):
    def test_checked_in_report_matches_current_inventory(self):
        summary = audit.check_report()
        self.assertEqual(len(summary["checkpoints"]), 92)

    def test_stale_report_is_rejected(self):
        original = audit.read

        def changed(root, rel):
            data = original(root, rel)
            return data + b" " if rel == audit.REPORT else data

        with patch.object(audit, "read", side_effect=changed):
            with self.assertRaisesRegex(ValueError, "FIX_AUDIT_STALE"):
                audit.check_report()

    def test_exact_inventory_and_distinct_statuses(self):
        result = audit.build()
        self.assertEqual(len(result["checkpoints"]), 92)
        self.assertEqual(sum(result["engineeringCounts"].values()), 92)
        self.assertEqual(sum(result["operationalCounts"].values()), 92)
        self.assertEqual(len(result["groupReviews"]), 8)
        self.assertEqual(len(result["phaseReviews"]), 6)
        self.assertEqual(result["mappedLocalTestBindings"]["distinctOriginalIds"] +
                         len(result["mappedLocalTestBindings"]["unmappedOriginalIds"]), 200)
        for row in result["checkpoints"]:
            if row["engineeringStatus"] != "VERIFIED":
                self.assertIn(row["primaryCause"], result["clusters"])
            if row["operationalStatus"] != "done":
                self.assertNotEqual(row["operationalStatus"], "VERIFIED")

    def test_missing_classification(self):
        clusters = copy.deepcopy(audit.CLUSTERS)
        clusters.pop("wsl")
        with self.assertRaisesRegex(ValueError, "FIX_CLASSIFICATION_COVERAGE"):
            audit.build(clusters=clusters)

    def test_duplicate_classification(self):
        clusters = copy.deepcopy(audit.CLUSTERS)
        clusters["commercial"]["ids"] += " FIX-002-01"
        with self.assertRaisesRegex(ValueError, "FIX_DUPLICATE_CAUSE"):
            audit.build(clusters=clusters)

    def test_missing_checkpoint_rejected(self):
        original = audit.load
        def changed(root, rel):
            data = original(root, rel)
            if rel == "config/product-checkpoints.json":
                data["checkpoints"].pop()
            return data
        with patch.object(audit, "load", side_effect=changed):
            with self.assertRaisesRegex(ValueError, "FIX_ID_COVERAGE"):
                audit.build()

    def test_acceptance_mutation_rejected(self):
        original = audit.load
        def changed(root, rel):
            data = original(root, rel)
            if rel == ".backlog/tasks/FIX-001-02.json":
                data["acceptance"][0]["statement"] = "Pretend it passed."
            return data
        with patch.object(audit, "load", side_effect=changed):
            with self.assertRaisesRegex(ValueError, "FIX_ACCEPTANCE_CHANGED"):
                audit.build()

    def test_removed_review_dependency_rejected(self):
        original = audit.load
        def changed(root, rel):
            data = original(root, rel)
            if rel == ".backlog/tasks/FIX-001-02.json":
                data["depends_on"] = []
            return data
        with patch.object(audit, "load", side_effect=changed):
            with self.assertRaisesRegex(ValueError, "FIX_REVIEW_DEPENDENCY"):
                audit.build()

    def test_duplicate_crosswalk_id_rejected(self):
        original = audit.load
        def changed(root, rel):
            data = original(root, rel)
            if rel == ".backlog/reviews/FIX-001.json":
                data["tasks"]["FIX-001-02"]["related_requirements"] = ["QBE-001", "QBE-001"]
            return data
        with patch.object(audit, "load", side_effect=changed):
            with self.assertRaisesRegex(ValueError, "FIX_RELATED_IDS"):
                audit.build()


if __name__ == "__main__":
    unittest.main()
