"""Exercise the closeout entrypoint's fail-closed guards with real Git."""
import os
import platform
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[2] / "scripts/qa-closeout-wsl.sh"


@unittest.skipUnless(os.name == "posix" and shutil.which("bash") and shutil.which("git"),
                     "POSIX shell and Git required")
class CloseoutGuards(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.base = Path(self.tmp.name)
        self.repo = self.base / "repo"
        self.repo.mkdir()
        self.output = self.base / "evidence"
        self.output.mkdir(mode=0o700)
        self.git("init", "-q", "-b", "fixture")
        (self.repo / "file").write_text("fixture\n")
        self.git("add", "file")
        self.git("-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid",
                 "commit", "-qm", "fixture")
        self.commit = self.git("rev-parse", "HEAD").stdout.strip()

    def git(self, *args):
        return subprocess.run(["git", *args], cwd=self.repo, text=True, capture_output=True, check=True)

    def run_script(self, *args):
        return subprocess.run(["bash", str(SCRIPT), *map(str, args)], cwd=self.repo,
                              text=True, capture_output=True, timeout=15, check=False)

    def test_usage_and_commit_mismatch_do_not_write(self):
        self.assertEqual(self.run_script().returncode, 2)
        result = self.run_script("0" * 40, self.output)
        self.assertEqual(result.returncode, 2)
        self.assertIn("COMMIT_MISMATCH", result.stderr)
        self.assertEqual(list(self.output.iterdir()), [])
        self.assertEqual(self.git("status", "--porcelain").stdout, "")

    def test_rejects_nonprivate_or_nonempty_output(self):
        self.output.chmod(0o755)
        result = self.run_script(self.commit, self.output)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("OUTPUT_DIRECTORY_MUST_BE_NEW_PRIVATE", result.stderr)
        self.output.chmod(0o700)
        (self.output / "existing").write_text("preserve")
        result = self.run_script(self.commit, self.output)
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual((self.output / "existing").read_text(), "preserve")

    def test_rejects_output_symlink(self):
        link = self.base / "link"
        link.symlink_to(self.output, target_is_directory=True)
        result = self.run_script(self.commit, link)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("OUTPUT_DIRECTORY_MUST_BE_NEW_PRIVATE", result.stderr)
        self.assertEqual(list(self.output.iterdir()), [])

    @unittest.skipIf(any(word in platform.release().lower() for word in ("microsoft", "wsl")),
                     "This guard is tested on non-WSL hosts")
    def test_non_wsl_host_never_installs_or_collects(self):
        result = self.run_script(self.commit, self.output)
        self.assertEqual(result.returncode, 2)
        self.assertIn("ACTUAL_WSL_REQUIRED", result.stderr)
        self.assertEqual(list(self.output.iterdir()), [])


if __name__ == "__main__":
    unittest.main()
