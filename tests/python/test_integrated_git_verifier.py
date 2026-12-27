import copy
import hashlib
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from lib.integrated_git_verifier import Objects, describe, sha256, verify

PIN = "12c43963139f0e8567cc93185e3002ef9dd6c2ccfd6ede018a00436566aec41d"
CANDIDATE = "c5e078d68b77eb71ce787d30d7f90130fdb43d4a"
PARENT = "266b295099d74d9e1a85c70d4a33310d607595ad"
TREE = "12241f2caac2fad61dc24a79bfa9c2628cd03fa6"


class IntegratedGitVerifierTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw = (ROOT / "config/integrated-git-manifest.json").read_bytes()
        cls.manifest = json.loads(cls.raw)

    def test_pinned_git_objects_match_manifest(self):
        result = verify(ROOT, self.raw, PIN, CANDIDATE)
        self.assertEqual((result["commit"], result["parent"], result["tree"]),
                         (CANDIDATE, PARENT, TREE))
        self.assertEqual(result["changedFiles"], 32)
        baseline = json.loads((ROOT / "config/product-baseline.json").read_text())
        self.assertEqual({k: result[k] for k in ("commit", "parent", "tree")}, baseline["candidate"])

    def test_valid_but_different_commit_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "CANDIDATE_COMMIT_MISMATCH"):
            verify(ROOT, self.raw, PIN, PARENT)

    def test_changed_manifest_is_rejected_before_parsing(self):
        with self.assertRaisesRegex(ValueError, "MANIFEST_DIGEST_MISMATCH"):
            verify(ROOT, self.raw + b" ", PIN)
        with self.assertRaisesRegex(ValueError, "INVALID_TRUSTED_MANIFEST_DIGEST"):
            verify(ROOT, self.raw, "")

    def test_forged_manifest_with_matching_digest_still_fails_object_comparison(self):
        for mutate in (
            lambda m: m["candidate"].update(parent=TREE),
            lambda m: m["candidate"].update(tree=PARENT),
            lambda m: m["files"].pop(),
            lambda m: m["files"].append(copy.deepcopy(m["files"][0])),
            lambda m: m["files"][0]["after"].update(sha256="0" * 64),
        ):
            manifest = copy.deepcopy(self.manifest)
            mutate(manifest)
            raw = json.dumps(manifest).encode()
            with self.assertRaisesRegex(ValueError, "INTEGRATED_OBJECTS_MISMATCH"):
                verify(ROOT, raw, sha256(raw))

    def test_duplicate_json_keys_and_corrupt_git_objects_fail_closed(self):
        raw = b'{"schema":"integrated-git-manifest-v1","schema":"other"}'
        with self.assertRaisesRegex(ValueError, "DUPLICATE_MANIFEST_KEY"):
            verify(ROOT, raw, sha256(raw))
        with patch("lib.integrated_git_verifier.subprocess.check_output", return_value=b"corrupt"):
            with self.assertRaisesRegex(ValueError, "GIT_OBJECT_HASH_MISMATCH"):
                Objects(ROOT).read("commit", CANDIDATE)

    def test_nested_binary_add_delete_and_mode_changes(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            def git(*args):
                return subprocess.check_output(["git", "-C", temp, *args], stderr=subprocess.PIPE,
                                               text=True).strip()
            git("init", "-q")
            git("config", "user.name", "Test")
            git("config", "user.email", "test@example.invalid")
            (root / "nested").mkdir()
            (root / "nested/delete").write_bytes(b"old")
            (root / "mode").write_bytes(b"x")
            git("add", ".")
            git("commit", "-qm", "base")
            (root / "nested/delete").unlink()
            (root / "nested/binary").write_bytes(bytes(range(256)))
            (root / "mode").chmod(0o755)
            git("add", ".")
            git("commit", "-qm", "candidate")
            manifest = describe(root, git("rev-parse", "HEAD"))
            entries = {item["path"]: item for item in manifest["files"]}
            self.assertIsNone(entries["nested/delete"]["after"])
            self.assertIsNone(entries["nested/binary"]["before"])
            self.assertEqual(entries["nested/binary"]["after"]["sha256"],
                             hashlib.sha256(bytes(range(256))).hexdigest())
            self.assertEqual(entries["mode"]["after"]["mode"], "100755")

    def test_cli_requires_explicit_trust_anchor(self):
        p = subprocess.run([sys.executable, str(ROOT / "scripts/verify-integrated-candidate.py")],
                           capture_output=True, text=True)
        self.assertNotEqual(p.returncode, 0)
        self.assertIn("--manifest-sha256", p.stderr)


if __name__ == "__main__":
    unittest.main()
