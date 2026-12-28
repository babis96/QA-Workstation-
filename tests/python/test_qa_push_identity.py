import subprocess
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[2] / "scripts/qa-push-identity.sh"


class PushIdentityTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.git("init", "-q")
        self.git("config", "user.name", "Test")
        self.git("config", "user.email", "test@example.test")
        self.first = self.commit("first")

    def git(self, *args):
        return subprocess.check_output(["git", *args], cwd=self.root, text=True,
                                       stderr=subprocess.DEVNULL).strip()

    def commit(self, name):
        (self.root / name).write_text(name)
        self.git("add", name)
        self.git("commit", "-qm", name)
        return self.git("rev-parse", "HEAD")

    def check(self, commit, before):
        return subprocess.run(["bash", str(SCRIPT), commit, before], cwd=self.root,
                              text=True, capture_output=True, check=False)

    def test_single_and_multiple_commits_in_one_push(self):
        second = self.commit("second")
        self.assertEqual(self.check(second, self.first).stdout.strip(), self.first)
        third = self.commit("third")
        result = self.check(third, self.first)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout.strip(), second)

    def test_wrong_head_invalid_before_and_unrelated_history_are_rejected(self):
        second = self.commit("second")
        self.assertNotEqual(self.check(self.first, second).returncode, 0)
        self.assertNotEqual(self.check(second, "0" * 40).returncode, 0)
        self.assertNotEqual(self.check(second, "bad").returncode, 0)
        self.assertNotEqual(self.check(second, second).returncode, 0)
        self.git("checkout", "-q", "--orphan", "other")
        other = self.commit("other")
        self.assertNotEqual(self.check(other, second).returncode, 0)

    def test_merge_head_is_rejected(self):
        self.git("checkout", "-qb", "side")
        side = self.commit("side")
        self.git("checkout", "-q", "--detach", self.first)
        self.commit("mainline")
        self.git("merge", "-q", "--no-ff", "-m", "merge", side)
        merge = self.git("rev-parse", "HEAD")
        result = self.check(merge, self.first)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("PUSH_HEAD_REQUIRES_ONE_PARENT", result.stderr)


if __name__ == "__main__":
    unittest.main()
