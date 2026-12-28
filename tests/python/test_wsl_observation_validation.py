import copy
import hashlib
import json
import subprocess
import tempfile
import unittest
from pathlib import Path

from lib.wsl_observation_validation import (
    BROWSERS, MAX_LOG_BYTES, RECOVERY_CHECKS, parse_log, validate_observation,
    read_registered_trust, signed_log, canonical_base64,
)


class WslObservationValidationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)

        def git(*args):
            return subprocess.check_output(
                ["git", "-C", str(self.root), *args], stderr=subprocess.DEVNULL
            ).decode().strip()

        git("init", "-q")
        lock = json.dumps({"lockfileVersion": 3, "packages": {
            "node_modules/playwright": {"version": "1.66.1"}
        }}).encode()
        (self.root / "package-lock.json").write_bytes(lock)
        git("add", "package-lock.json")
        git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "fixture")
        self.report = {
            "schema": "qa-runtime-observation-v1", "scope": "actual-wsl",
            "status": "WSL_OBSERVED", "checkpointCertification": "NOT_PERFORMED",
            "wslKernelDetected": True,
            "source": {"commit": git("rev-parse", "HEAD"), "tree": git("rev-parse", "HEAD^{tree}"),
                       "clean": True, "lockSha256": hashlib.sha256(lock).hexdigest()},
            "checks": {
                "cleanShell": {"status": "PASS", "version": "24.24.0", "repeated": True},
                "runtime": {"status": "PASS", "node": "24.24.0",
                            "lock": {"version": 3, "playwright": "1.66.1"},
                            "playwrightVersion": "1.66.1", "notoSans": True, "issues": [],
                            "pdfTools": {name: {"present": True, "version": "26.01.0"}
                                         for name in ("pdfinfo", "pdftotext", "pdftoppm", "pdffonts", "pdfimages")}},
                "browsers": {name: "PASS" for name in BROWSERS},
                "recovery": {"status": "PASS", "checks": dict.fromkeys(RECOVERY_CHECKS, True),
                             "backupSha256": "a" * 64, "restoredSha256": "a" * 64},
            },
            "issues": [],
        }

    def test_complete_is_consistency_only(self):
        result = validate_observation(self.report, self.root)
        self.assertEqual(result["status"], "CONSISTENT_WSL_OBSERVATION")
        self.assertEqual(result["checkpointCertification"], "NOT_PERFORMED")
        self.assertEqual(result["machineAuthenticity"], "NOT_VERIFIED")

    def test_incomplete_webkit_log_is_reported_without_private_text(self):
        self.report["status"] = "INCOMPLETE"
        self.report["checks"]["browsers"]["webkit"] = "FAIL"
        self.report["checks"]["browserDiagnostics"] = {"webkit": "BROWSER_SYSTEM_LIBRARIES_MISSING"}
        self.report["issues"] = ["BROWSER_LAUNCH_FAILED", "/private/user/token"]
        result = validate_observation(self.report, self.root)
        self.assertEqual(result["status"], "INCOMPLETE_WSL_OBSERVATION")
        self.assertIn("BROWSER_LAUNCH_FAILED", result["unconfirmed"])
        self.assertNotIn("/private", json.dumps(result))

    def test_success_claim_with_failed_browser_is_rejected(self):
        self.report["checks"]["browsers"]["webkit"] = "FAIL"
        with self.assertRaisesRegex(ValueError, "INCONSISTENT_SUCCESS"):
            validate_observation(self.report, self.root)

    def test_success_requires_every_recovery_check_and_pinned_runtime(self):
        for change in (
            lambda r: r["checks"]["recovery"]["checks"].update(writerKilled=False),
            lambda r: r["checks"]["recovery"].update(restoredSha256="b" * 64),
            lambda r: r["checks"]["runtime"].update(playwrightVersion="1.0.0"),
            lambda r: r["checks"]["cleanShell"].update(repeated=False),
            lambda r: r["source"].update(clean=False),
            lambda r: r.update(wslKernelDetected=False),
        ):
            report = copy.deepcopy(self.report)
            change(report)
            with self.assertRaisesRegex(ValueError, "INCONSISTENT_SUCCESS"):
                validate_observation(report, self.root)

    def test_changed_source_and_checkpoint_claim_are_rejected(self):
        for field in ("tree", "lockSha256"):
            report = copy.deepcopy(self.report)
            report["source"][field] = "0" * len(report["source"][field])
            with self.assertRaisesRegex(ValueError, "SOURCE_.*_MISMATCH"):
                validate_observation(report, self.root)
        self.report["checkpointCertification"] = "VERIFIED"
        with self.assertRaisesRegex(ValueError, "CHECKPOINT_CLAIM_FORBIDDEN"):
            validate_observation(self.report, self.root)

    def test_log_parsing_requires_one_unique_well_formed_report(self):
        body = json.dumps(self.report, indent=2).encode()
        self.assertEqual(parse_log("npm output\nέλεγχος\n".encode() + body + b"\nLog: private"), self.report)
        for raw in (body + b"\n" + body, body.replace(b'"status": "WSL_OBSERVED"',
                    b'"status": "WSL_OBSERVED", "status": "INCOMPLETE"', 1),
                    b"X" * (MAX_LOG_BYTES + 1), b"\xff"):
            with self.assertRaises((ValueError, UnicodeError)):
                parse_log(raw)

    def test_unavailable_source_and_private_diagnostics_are_rejected(self):
        self.report["source"]["commit"] = "0" * 40
        with self.assertRaisesRegex(ValueError, "SOURCE_GIT_OBJECT_UNAVAILABLE"):
            validate_observation(self.report, self.root)
        self.report["source"]["commit"] = subprocess.check_output(
            ["git", "-C", str(self.root), "rev-parse", "HEAD"]).decode().strip()
        self.report["checks"]["browserDiagnostics"] = {"webkit": "/private/secret"}
        with self.assertRaisesRegex(ValueError, "INVALID_BROWSER_DIAGNOSTICS"):
            validate_observation(self.report, self.root)


    def test_registered_trust_requires_private_separate_regular_files(self):
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            trust = folder / "trust.json"
            trust.write_text(json.dumps({"schema": "qa-wsl-trust-v1", "maxAgeMs": 60000,
                                         "machines": [{"signerId": "machine",
                                                       "publicKey": "-----BEGIN PUBLIC KEY-----\nfixture"}]}))
            trust.chmod(0o600)
            age, keys = read_registered_trust(trust, self.root)
            self.assertEqual(age, 60000)
            self.assertIn("machine", keys)
            link = folder / "link.json"
            link.symlink_to(trust)
            with self.assertRaisesRegex(ValueError, "UNSAFE_TRUST_PATH"):
                read_registered_trust(link, self.root)
            trust.chmod(0o644)
            with self.assertRaisesRegex(ValueError, "UNSAFE_TRUST_FILE"):
                read_registered_trust(trust, self.root)
            trust.chmod(0o600)
            inside = self.root / "trust.json"
            inside.write_bytes(trust.read_bytes())
            inside.chmod(0o600)
            with self.assertRaisesRegex(ValueError, "TRUST_IN_WORKTREE"):
                read_registered_trust(inside, self.root)

    def test_signed_envelopes_reject_duplicates_and_noncanonical_encoding(self):
        raw = b'{\n "schema": "qa-wsl-signed-observation-v1", "payload": "YQ==", "signature": "Yg=="\n}'
        self.assertEqual(signed_log(raw)["payload"], "YQ==")
        self.assertEqual(canonical_base64("YQ==", 1), b"a")
        self.assertEqual(canonical_base64("YWI=", 2), b"ab")
        with self.assertRaisesRegex(ValueError, "INVALID_BASE64"):
            canonical_base64("YWJj", 2)
        with self.assertRaisesRegex(ValueError, "INVALID_BASE64"):
            canonical_base64("YR==", 1)
        with self.assertRaisesRegex(ValueError, "EXACTLY_ONE_SIGNED_OBSERVATION_REQUIRED"):
            signed_log(raw + b"\n" + raw)

if __name__ == "__main__":
    unittest.main()
