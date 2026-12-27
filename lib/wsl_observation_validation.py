"""Check the consistency of a pasted WSL observation without trusting its origin."""
import base64
import hashlib
import json
import os
import stat
import tempfile
import time
from pathlib import Path
import re
import subprocess

MAX_LOG_BYTES = 4 * 1024 * 1024
SCHEMA = "qa-runtime-observation-v1"
BROWSERS = ("chromium", "firefox", "webkit")
RECOVERY_CHECKS = (
    "cleanShellRepeated", "onlineBackupDuringWrite", "writerKilled",
    "restartRolledBackUncommitted", "trustedHashRequired", "tenantSetRequired",
    "restoreWithoutOverwrite", "restoredTenantIsolation",
)
ISSUES = {
    "LINUX_NODE24_AND_REQUESTED_KERNEL_REQUIRED", "SOURCE_WORKTREE_NOT_CLEAN",
    "SOURCE_OR_RUNTIME_ROOT_INVALID", "CLEAN_SHELL_FAILED",
    "RUNTIME_PREFLIGHT_FAILED", "BROWSER_LAUNCH_FAILED", "RECOVERY_DRILL_FAILED",
}
BROWSER_DIAGNOSTICS = {
    "BROWSER_SYSTEM_LIBRARIES_MISSING", "BROWSER_BINARY_MISSING", "BROWSER_TIMEOUT",
    "BROWSER_LAUNCH_FAILED", "BROWSER_PAGE_FAILED", "BROWSER_CLOSE_FAILED",
}


def require(condition, code):
    if not condition:
        raise ValueError(code)


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, "DUPLICATE_JSON_KEY")
        result[key] = value
    return result


def parse_log(raw):
    require(isinstance(raw, bytes) and len(raw) <= MAX_LOG_BYTES, "LOG_TOO_LARGE")
    text = raw.decode("utf-8", errors="strict")
    # The collector writes its schema as the first field of a top-level object.
    matches = list(re.finditer(
        r'(?m)^\{[ \t]*(?:\r?\n[ \t]*)?"schema"\s*:\s*"qa-runtime-observation-v1"', text))
    require(len(matches) == 1, "EXACTLY_ONE_OBSERVATION_REQUIRED")
    decoder = json.JSONDecoder(object_pairs_hook=unique_object,
                               parse_constant=lambda _: require(False, "INVALID_JSON_NUMBER"))
    try:
        report, _ = decoder.raw_decode(text, matches[0].start())
    except json.JSONDecodeError as error:
        raise ValueError("INVALID_OBSERVATION_JSON") from error
    require(isinstance(report, dict), "INVALID_OBSERVATION_JSON")
    return report


def git(root, *args):
    try:
        return subprocess.check_output(
            ["git", "--no-replace-objects", "-C", str(root), *args],
            stderr=subprocess.DEVNULL, timeout=15)
    except (OSError, subprocess.SubprocessError) as error:
        raise ValueError("SOURCE_GIT_OBJECT_UNAVAILABLE") from error


def hex_digest(value, size):
    return isinstance(value, str) and re.fullmatch(r"[a-f0-9]{%d}" % size, value) is not None


def validate_observation(report, root):
    require(report.get("schema") == SCHEMA and report.get("scope") == "actual-wsl",
            "INVALID_OBSERVATION_SCOPE")
    require(report.get("checkpointCertification") == "NOT_PERFORMED", "CHECKPOINT_CLAIM_FORBIDDEN")
    status = report.get("status")
    require(status in ("WSL_OBSERVED", "INCOMPLETE"), "INVALID_OBSERVATION_STATUS")
    source = report.get("source")
    require(isinstance(source, dict) and hex_digest(source.get("commit"), 40) and
            hex_digest(source.get("tree"), 40) and hex_digest(source.get("lockSha256"), 64) and
            type(source.get("clean")) is bool, "INVALID_SOURCE")
    commit = source["commit"]
    require(git(root, "cat-file", "-t", commit).strip() == b"commit", "SOURCE_NOT_COMMIT")
    tree = git(root, "rev-parse", commit + "^{tree}").decode().strip()
    size = int(git(root, "cat-file", "-s", commit + ":package-lock.json").strip())
    require(0 < size <= MAX_LOG_BYTES, "SOURCE_LOCK_TOO_LARGE")
    lock_bytes = git(root, "show", commit + ":package-lock.json")
    require(tree == source["tree"], "SOURCE_TREE_MISMATCH")
    require(hashlib.sha256(lock_bytes).hexdigest() == source["lockSha256"], "SOURCE_LOCK_MISMATCH")
    lock = json.loads(lock_bytes, object_pairs_hook=unique_object)
    pinned = lock["packages"]["node_modules/playwright"]["version"]

    issues = report.get("issues")
    require(isinstance(issues, list) and all(isinstance(x, str) for x in issues) and
            len(issues) <= 32, "INVALID_ISSUES")
    checks = report.get("checks")
    require(isinstance(checks, dict), "INVALID_CHECKS")
    reasons = []
    if report.get("wslKernelDetected") is not True:
        reasons.append("WSL_KERNEL_UNCONFIRMED")
    if not source["clean"]:
        reasons.append("SOURCE_WORKTREE_NOT_CLEAN")
    shell = checks.get("cleanShell")
    shell_ok = (isinstance(shell, dict) and shell.get("status") == "PASS" and
                shell.get("repeated") is True and isinstance(shell.get("version"), str) and
                re.fullmatch(r"24\.\d+\.\d+", shell["version"]) is not None)
    if not shell_ok:
        reasons.append("CLEAN_SHELL_UNCONFIRMED")
    runtime = checks.get("runtime")
    runtime_ok = isinstance(runtime, dict) and runtime.get("status") == "PASS"
    if runtime_ok:
        pdf = runtime.get("pdfTools")
        lock_check = runtime.get("lock")
        runtime_ok = (
            shell_ok and runtime.get("node") == shell["version"] and
            isinstance(lock_check, dict) and lock_check.get("version") == lock["lockfileVersion"] and
            lock_check.get("playwright") == pinned and runtime.get("playwrightVersion") == pinned and
            runtime.get("notoSans") is True and runtime.get("issues") == [] and isinstance(pdf, dict) and
            all(isinstance(pdf.get(tool), dict) and pdf[tool].get("present") is True and
                isinstance(pdf[tool].get("version"), str) and bool(pdf[tool]["version"])
                for tool in ("pdfinfo", "pdftotext", "pdftoppm", "pdffonts", "pdfimages"))
        )
    if not runtime_ok:
        reasons.append("RUNTIME_UNCONFIRMED")
    browsers = checks.get("browsers")
    states = {name: browsers.get(name) if isinstance(browsers, dict) and
              browsers.get(name) in ("PASS", "FAIL") else "UNCONFIRMED" for name in BROWSERS}
    if not all(value == "PASS" for value in states.values()):
        reasons.append("BROWSER_LAUNCH_FAILED")
    diagnostics = checks.get("browserDiagnostics", {})
    require(isinstance(diagnostics, dict) and all(
        name in BROWSERS and states[name] == "FAIL" and code in BROWSER_DIAGNOSTICS
        for name, code in diagnostics.items()), "INVALID_BROWSER_DIAGNOSTICS")
    recovery = checks.get("recovery")
    recovery_ok = (isinstance(recovery, dict) and recovery.get("status") == "PASS" and
                   isinstance(recovery.get("checks"), dict) and
                   all(recovery["checks"].get(name) is True for name in RECOVERY_CHECKS) and
                   hex_digest(recovery.get("backupSha256"), 64) and
                   hex_digest(recovery.get("restoredSha256"), 64) and
                   recovery["backupSha256"] == recovery["restoredSha256"])
    if not recovery_ok:
        reasons.append("RECOVERY_UNCONFIRMED")
    if status == "WSL_OBSERVED":
        require(not reasons and not issues, "INCONSISTENT_SUCCESS")
    else:
        require(bool(issues), "INCOMPLETE_WITHOUT_ISSUES")
    safe_issues = sorted({issue if issue in ISSUES else "UNRECOGNIZED_ISSUE" for issue in issues})
    return {
        "status": "CONSISTENT_WSL_OBSERVATION" if status == "WSL_OBSERVED" else "INCOMPLETE_WSL_OBSERVATION",
        "checkpointCertification": "NOT_PERFORMED",
        "machineAuthenticity": "NOT_VERIFIED",
        "source": {"commit": commit, "tree": tree, "lockSha256": source["lockSha256"]},
        "browsers": states, "browserDiagnostics": diagnostics,
        "unconfirmed": reasons, "reportedIssues": safe_issues,
    }


def signed_log(raw):
    require(isinstance(raw, bytes) and len(raw) <= MAX_LOG_BYTES, "LOG_TOO_LARGE")
    text = raw.decode("utf-8", errors="strict")
    matches = list(re.finditer(
        r'(?m)^\{[ \t]*(?:\r?\n[ \t]*)?"schema"\s*:\s*"qa-wsl-signed-observation-v1"', text))
    require(len(matches) == 1, "EXACTLY_ONE_SIGNED_OBSERVATION_REQUIRED")
    decoder = json.JSONDecoder(object_pairs_hook=unique_object,
                               parse_constant=lambda _: require(False, "INVALID_JSON_NUMBER"))
    try:
        envelope, _ = decoder.raw_decode(text, matches[0].start())
    except json.JSONDecodeError as error:
        raise ValueError("INVALID_SIGNED_OBSERVATION") from error
    require(isinstance(envelope, dict) and set(envelope) == {"schema", "payload", "signature"},
            "INVALID_SIGNED_OBSERVATION")
    return envelope


def canonical_base64(value, limit):
    require(isinstance(value, str) and limit >= 0 and len(value) <= 4 * ((limit + 2) // 3), "INVALID_BASE64")
    try:
        decoded = base64.b64decode(value, validate=True)
    except (ValueError, TypeError) as error:
        raise ValueError("INVALID_BASE64") from error
    require(len(decoded) <= limit and base64.b64encode(decoded).decode("ascii") == value, "INVALID_BASE64")
    return decoded


def read_registered_trust(file, root):
    # The trust registry is supplied independently of the signed observation.
    path = Path(file)
    require(path.is_absolute() and not any(p.is_symlink() for p in (path, *path.parents)),
            "UNSAFE_TRUST_PATH")
    require(not path.resolve().is_relative_to(root.resolve()), "TRUST_IN_WORKTREE")
    parent = path.parent.stat()
    require(stat.S_ISDIR(parent.st_mode) and not (parent.st_mode & 0o077) and
            (not hasattr(os, "getuid") or parent.st_uid == os.getuid()), "UNSAFE_TRUST_DIRECTORY")
    before = path.lstat()
    require(stat.S_ISREG(before.st_mode) and before.st_nlink == 1 and not (before.st_mode & 0o077) and
            before.st_size <= 1000000 and (not hasattr(os, "getuid") or before.st_uid == os.getuid()),
            "UNSAFE_TRUST_FILE")
    fd = os.open(path, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0))
    with os.fdopen(fd, "rb") as stream:
        after = os.fstat(stream.fileno())
        require((before.st_dev, before.st_ino) == (after.st_dev, after.st_ino) and after.st_nlink == 1 and
                stat.S_ISREG(after.st_mode) and not (after.st_mode & 0o077) and
                (not hasattr(os, "getuid") or after.st_uid == os.getuid()), "UNSAFE_TRUST_FILE")
        raw = stream.read(1000001)
    require(len(raw) <= 1000000, "UNSAFE_TRUST_FILE")
    trust = json.loads(raw, object_pairs_hook=unique_object,
                       parse_constant=lambda _: require(False, "INVALID_JSON_NUMBER"))
    require(isinstance(trust, dict) and set(trust) == {"schema", "maxAgeMs", "machines"} and
            trust["schema"] == "qa-wsl-trust-v1" and type(trust["maxAgeMs"]) is int and
            0 < trust["maxAgeMs"] <= 30 * 86400000 and isinstance(trust["machines"], list) and
            0 < len(trust["machines"]) <= 32, "INVALID_WSL_TRUST")
    keys = {}
    for entry in trust["machines"]:
        require(isinstance(entry, dict) and set(entry) == {"signerId", "publicKey"} and
                isinstance(entry["signerId"], str) and re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,63}", entry["signerId"]) and
                entry["signerId"] not in keys and isinstance(entry["publicKey"], str) and
                entry["publicKey"].startswith("-----BEGIN PUBLIC KEY-----") and len(entry["publicKey"]) <= 8192,
                "INVALID_WSL_TRUST")
        keys[entry["signerId"]] = entry["publicKey"]
    return trust["maxAgeMs"], keys


def verify_signed_observation(raw, trust_file, expected_commit, root, now_ms=None):
    require(hex_digest(expected_commit, 40), "EXPECTED_COMMIT_REQUIRED")
    max_age, keys = read_registered_trust(trust_file, root)
    envelope = signed_log(raw)
    payload = canonical_base64(envelope["payload"], MAX_LOG_BYTES)
    signature = canonical_base64(envelope["signature"], 64)
    require(len(signature) == 64, "INVALID_SIGNATURE")
    data = json.loads(payload, object_pairs_hook=unique_object,
                      parse_constant=lambda _: require(False, "INVALID_JSON_NUMBER"))
    require(isinstance(data, dict) and set(data) == {"schema", "signerId", "issuedAt", "observation"} and
            data["schema"] == "qa-wsl-signed-payload-v1" and isinstance(data["signerId"], str) and
            data["signerId"] in keys and type(data["issuedAt"]) is int, "INVALID_SIGNED_PAYLOAD")
    now = int(time.time() * 1000) if now_ms is None else now_ms
    require(0 < data["issuedAt"] <= now and now - data["issuedAt"] <= max_age, "WSL_SIGNATURE_EXPIRED")
    with tempfile.TemporaryDirectory(prefix="qa-wsl-verify-") as directory:
        folder = Path(directory)
        (folder / "key.pem").write_text(keys[data["signerId"]], encoding="ascii")
        (folder / "payload").write_bytes(payload)
        (folder / "signature").write_bytes(signature)
        try:
            kind = subprocess.run(["openssl", "pkey", "-pubin", "-in", str(folder / "key.pem"),
                                   "-text", "-noout"], capture_output=True, timeout=10)
            require(kind.returncode == 0 and kind.stdout.startswith(b"ED25519 Public-Key:"), "INVALID_WSL_KEY")
            check = subprocess.run(["openssl", "pkeyutl", "-verify", "-rawin", "-pubin",
                                    "-inkey", str(folder / "key.pem"), "-in", str(folder / "payload"),
                                    "-sigfile", str(folder / "signature")], capture_output=True, timeout=10)
            require(check.returncode == 0, "WSL_SIGNATURE_INVALID")
        except (OSError, subprocess.SubprocessError) as error:
            raise ValueError("WSL_SIGNATURE_UNAVAILABLE") from error
    report = data["observation"]
    require(isinstance(report, dict) and isinstance(report.get("source"), dict) and
            report["source"].get("commit") == expected_commit, "WSL_COMMIT_MISMATCH")
    result = validate_observation(report, root)
    require(result["status"] == "CONSISTENT_WSL_OBSERVATION", "WSL_OBSERVATION_INCOMPLETE")
    result.update(status="VERIFIED_REGISTERED_WSL_OBSERVATION", machineAuthenticity="REGISTERED_SIGNER_VERIFIED",
                  signerId=data["signerId"], issuedAt=data["issuedAt"])
    return result
