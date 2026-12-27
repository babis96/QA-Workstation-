import copy
import unittest

from scripts.legacy_implementation_audit import IDS, git_blob, sha256, verify_records


class LegacyImplementationAuditTests(unittest.TestCase):
    def setUp(self):
        self.data = b"synthetic historical source\n"
        self.pins = {}
        self.rows = []
        for ident in IDS:
            branch = "feat/tb-" + ident[-3:] + "-fixture"
            commit, anchor = "a" * 40, "b" * 40
            self.pins[branch] = commit
            self.rows.append({"id": ident, "branch": branch, "commit": commit,
                              "anchorCommit": anchor, "path": "scripts/example.mjs",
                              "blobSha": git_blob(self.data), "sha256": sha256(self.data),
                              "evidenceLevel": "matching-ancestor-blob"})

    def verify(self, rows=None, anchor=True, branch=None):
        return verify_records(rows if rows is not None else self.rows, self.pins,
                              lambda *_: self.data, lambda _: anchor, lambda *_: branch)

    def test_matching_blobs_do_not_claim_unavailable_branch_objects(self):
        self.assertEqual(self.verify(), {"matchingAncestorBlobs": 23, "branchObjectsAvailable": 0})
        self.assertEqual(self.verify(branch=self.data)["branchObjectsAvailable"], 23)

    def test_changed_blob_branch_and_ancestor_are_rejected(self):
        for field, value in (("sha256", "0" * 64), ("commit", "c" * 40),
                             ("path", "../outside")):
            rows = copy.deepcopy(self.rows)
            rows[0][field] = value
            with self.assertRaises(ValueError):
                self.verify(rows)
        with self.assertRaises(ValueError):
            self.verify(anchor=False)
        with self.assertRaises(ValueError):
            self.verify(branch=b"changed")

    def test_missing_and_duplicate_ids_are_rejected(self):
        with self.assertRaises(ValueError):
            self.verify(self.rows[:-1])
        rows = copy.deepcopy(self.rows)
        rows[-1] = rows[0]
        with self.assertRaises(ValueError):
            self.verify(rows)


if __name__ == "__main__":
    unittest.main()
