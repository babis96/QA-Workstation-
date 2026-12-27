"""Check the consistency of a pasted WSL observation without trusting its origin."""
import hashlib
import json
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
                   hex_digest(recovery.get("restoredSha256"), 64))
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
