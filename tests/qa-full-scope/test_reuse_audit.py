import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "design" / "qa-full-scope"))
import reuse_audit


REPO = Path(__file__).resolve().parents[2]


class ReuseAuditTests(unittest.TestCase):
    def test_stale_source_hash_is_rejected(self):
        self.assertEqual(reuse_audit.source_hash_status("expected", "changed"), "MISMATCH")
        self.assertEqual(reuse_audit.source_hash_status("expected", None), "MISSING")
        self.assertEqual(reuse_audit.source_hash_status("same", "same"), "MATCH")

    def test_duplicate_confirmed_owner_is_rejected(self):
        rows = [
            {"capability_id": "CAP-1", "confirmed_owner_id": "QBE-001"},
            {"capability_id": "CAP-2", "confirmed_owner_id": "QBE-001"},
            {"capability_id": "CAP-3", "confirmed_owner_id": ""},
        ]
        self.assertEqual(
            reuse_audit.duplicate_confirmed_owners(rows),
            {"QBE-001": ["CAP-1", "CAP-2"]},
        )

    def test_unreviewed_candidate_overlap_is_not_an_owner_collision(self):
        rows = [
            {"capability_id": "CAP-1", "confirmed_owner_id": ""},
            {"capability_id": "CAP-2", "confirmed_owner_id": ""},
        ]
        self.assertEqual(reuse_audit.duplicate_confirmed_owners(rows), {})

    def test_scope_guard_rejects_non_full_scope_changes(self):
        self.assertTrue(reuse_audit.allowed_change("design/qa-full-scope/reuse-ledger.csv"))
        self.assertTrue(reuse_audit.allowed_change(".backlog/tasks/QF-001.json"))
        self.assertFalse(reuse_audit.allowed_change("design/FIRST_CLIENT_COMPLETION_MASTER_PLAN.md"))
        self.assertFalse(reuse_audit.allowed_change("lib/qa-runner.mjs"))

    def test_real_inventory_is_source_bound_and_commercial_files_are_unchanged(self):
        with tempfile.TemporaryDirectory() as tmp:
            audit = reuse_audit.build(REPO, Path(tmp))
        self.assertEqual(audit["status"], "PASS_WITH_SEMANTIC_REVIEW_PENDING")
        self.assertEqual(audit["capability_count"], 169)
        self.assertEqual(audit["native_id_count"], 475)
        self.assertEqual(audit["uqa_id_count"], 93)
        self.assertEqual(audit["source_hash_mismatches"], [])
        self.assertEqual(audit["protected_file_differences"], [])
        self.assertEqual(audit["scope_violations"], [])
        self.assertEqual(audit["verified_semantic_mappings"], 0)


if __name__ == "__main__":
    unittest.main()
