import hashlib
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from scripts import verify_independent_ci as verify


class IndependentCiTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        (self.root / "lib").mkdir()
        (self.root / "lib/a.mjs").write_text("export const a=1;\n", encoding="utf-8")
        (self.root / "notes.md").write_text("not a source", encoding="utf-8")
        self.rows = [{"path": "lib/a.mjs", "sha256": hashlib.sha256(
            (self.root / "lib/a.mjs").read_bytes()).hexdigest()}]
        self.tracked = {"lib/a.mjs"}

    def tearDown(self):
        self.temp.cleanup()

    def test_hashes_actual_bytes_and_rejects_mutation(self):
        expected = hashlib.sha256(json.dumps(self.rows, ensure_ascii=False,
            separators=(",", ":")).encode()).hexdigest()
        self.assertEqual(verify.verify_source_rows(self.rows, self.root, self.tracked), expected)
        (self.root / "lib/a.mjs").write_text("changed", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "SOURCE_SET_OR_DIGEST_CHANGED"):
            verify.verify_source_rows(self.rows, self.root, self.tracked)

    def test_rejects_duplicates_traversal_untracked_and_extra_sources(self):
        for rows in (self.rows * 2, [{"path": "../a.mjs", "sha256": "a" * 64}],
                     [{"path": "/a.mjs", "sha256": "a" * 64}]):
            with self.assertRaises(ValueError):
                verify.verify_source_rows(rows, self.root, self.tracked)
        with self.assertRaisesRegex(ValueError, "UNTRACKED_SOURCE"):
            verify.verify_source_rows(self.rows, self.root, set())
        (self.root / "lib/b.mjs").write_text("extra", encoding="utf-8")
        with self.assertRaises(ValueError):
            verify.verify_source_rows(self.rows, self.root, self.tracked)

    @unittest.skipIf(os.name == "nt", "symlink permissions vary")
    def test_rejects_symlink_even_for_non_source_files(self):
        (self.root / "link.md").symlink_to(self.root / "notes.md")
        with self.assertRaisesRegex(ValueError, "SOURCE_SYMLINK"):
            verify.verify_source_rows(self.rows, self.root, self.tracked)

    def test_git_identity_requires_actual_parent_and_tree(self):
        commit, parent, tree = "a" * 40, "b" * 40, "c" * 40
        replies = [f"{commit} {parent}\n".encode(), f"{tree}\n".encode(), b""]
        with patch.object(verify, "git", side_effect=replies):
            verify.check_identity(commit, parent, tree)
        with patch.object(verify, "git", return_value=f"{commit} {'d' * 40}\n".encode()):
            with self.assertRaisesRegex(ValueError, "GIT_COMMIT_OR_PARENT"):
                verify.check_identity(commit, parent, tree)
        with self.assertRaisesRegex(ValueError, "GIT_EXPECTATIONS"):
            verify.check_identity(commit, "not-a-sha", tree)


if __name__ == "__main__":
    unittest.main()
