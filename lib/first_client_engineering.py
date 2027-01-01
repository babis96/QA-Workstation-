"""Scoped local engineering observations, separate from original certification."""
import hashlib
import json
import os
from pathlib import Path
import re
import shlex
import stat
import subprocess

from lib.first_client_readiness import PACKAGE_IDS

SCOPE = "config/first-client-engineering-scope.json"
REPORT = "config/first-client-engineering-observation.json"
NATIVE = "node:tests/windows-private-comparison.test.cjs"
MANDATORY = "mandatory-product-gates"
HASH = re.compile(r"[a-f0-9]{64}\Z")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def source_fingerprint(root):
    """Bind the observation to tracked and new source, excluding the report itself."""
    raw = subprocess.check_output(
        ["git", "-C", str(root), "ls-files", "-z", "--cached", "--others", "--exclude-standard"]
    )
    h = hashlib.sha256()
    for name in sorted(set(raw.decode().split("\0")) - {"", REPORT}):
        p = root / name
        info = p.lstat()
        if stat.S_ISLNK(info.st_mode):
            data = os.readlink(p).encode()
            mode = "link"
        elif stat.S_ISREG(info.st_mode):
            data = p.read_bytes()
            mode = "executable" if info.st_mode & 0o111 else "file"
        else:
            raise ValueError("UNSUPPORTED_SOURCE_FILE")
        h.update(name.encode() + b"\0" + mode.encode() + b"\0" + hashlib.sha256(data).digest())
    return h.hexdigest()


def read_scope(root):
    data = json.loads((root / SCOPE).read_text())
    if data.get("schema") != 1 or set(data.get("packages", {})) != set(PACKAGE_IDS[1:]):
        raise ValueError("SCOPE_INCOMPLETE")
    for ident, package in data["packages"].items():
        checks = package["checks"]
        if not checks or len(checks) != len(set(checks)):
            raise ValueError("SCOPE_CHECKS_INVALID")
        for check in checks:
            kind, name = check.split(":", 1)
            if kind == "node":
                valid = re.fullmatch(r"(tests|scripts)/[A-Za-z0-9_./-]+\.(mjs|cjs|js)", name)
                valid = valid and ".." not in name.split("/")
            elif kind == "python":
                valid = re.fullmatch(r"test_[A-Za-z0-9_]+\.py", name)
            else:
                valid = False
            if not valid:
                raise ValueError("SCOPE_CHECK_INVALID")
            file = root / ("tests/python" if kind == "python" else "") / name
            if not file.is_file() or file.is_symlink():
                raise ValueError("SCOPE_CHECK_MISSING")
        # A scope may add checks, but cannot silently omit the historical
        # executed checks or the original unresolved acceptance rows.
        candidate = json.loads((root / f".backlog/evidence/{ident}-candidate.json").read_text())
        unmatched = {r["id"] for r in candidate["coverage"] if r["disposition"] == "UNVERIFIED"}
        if unmatched != set(package["originalUnmatched"]):
            raise ValueError("SCOPE_ORIGINAL_ROWS_CHANGED")
        historical = set()
        for run in candidate["verification"]:
            args = shlex.split(run["command"])
            if "node" in args:
                historical.update("node:" + a for a in args if a.startswith(("tests/", "scripts/"))
                                  and a.endswith((".mjs", ".cjs", ".js")))
            if "python3" in args and "-p" in args:
                historical.add("python:" + args[args.index("-p") + 1])
        if not historical <= set(checks):
            raise ValueError("SCOPE_HISTORICAL_CHECK_OMITTED")
    missing = {i for p in data["packages"].values() for i in p["originalUnmatched"]}
    if set(data.get("witnesses", {})) != missing:
        raise ValueError("SCOPE_WITNESSES_INCOMPLETE")
    for ident, witness in data["witnesses"].items():
        package = next(p for p in data["packages"].values() if ident in p["originalUnmatched"])
        allowed = set(package["checks"]) | {MANDATORY}
        if witness.get("check") not in allowed or not isinstance(witness.get("name"), str) or not witness["name"]:
            raise ValueError("SCOPE_WITNESS_INVALID")
    return data


def required_checks(scope):
    return {c for p in scope["packages"].values() for c in p["checks"]} | {MANDATORY}


def valid_result(row):
    return (isinstance(row, dict) and row.get("status") == "PASS"
            and type(row.get("exit")) is int and row["exit"] == 0
            and type(row.get("tests")) is int and row["tests"] > 0
            and type(row.get("skipped")) is int and row["skipped"] == 0
            and type(row.get("todo")) is int and row["todo"] == 0
            and isinstance(row.get("outputSha256"), str) and HASH.fullmatch(row["outputSha256"]))


def native_windows_observation(root):
    """Reuse the recorded native probe only while its runtime source remains identical."""
    name = ".backlog/evidence/observations/QA-native-windows-b04a2e1.json"
    try:
        raw = (root / name).read_bytes()
        obs = json.loads(raw)
        candidate = json.loads((root / ".backlog/evidence/QA-0505-candidate.json").read_text())
        if not any(o.get("path") == name and o.get("sha256") == digest(raw)
                   for o in candidate.get("observations", [])):
            return None
        commit = obs["source_commit"]
        if not re.fullmatch(r"[a-f0-9]{40}", commit):
            return None
        subprocess.run(["git", "-C", str(root), "merge-base", "--is-ancestor", commit, "HEAD"],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        changed = subprocess.check_output(
            ["git", "-C", str(root), "diff", "--name-only", commit, "--", "lib",
             "tests/windows-private-comparison.test.cjs", "scripts/windows-private-storage-probe.cjs"]
        ).decode().splitlines()
        # The probe uses JavaScript modules. Python readiness changes do not affect it.
        if any(p.endswith((".mjs", ".cjs", ".js")) for p in changed):
            return None
        probe, test = obs["probe"], obs["test"]
        if not (probe["platform"] == "win32" and probe["sqliteLockBlocked"] is True
                and probe["sqliteLockReleased"] is True and probe["acl"]["after"]["protected"] is True
                and probe["acl"]["after"]["ownerIsCurrent"] is True
                and probe["acl"]["after"]["otherAllowRules"] == 0
                and test["executed"] == 1 and test["failed"] == 0 and test["skipped"] == 0):
            return None
        return {"status": "PASS", "exit": 0, "tests": 1, "skipped": 0, "todo": 0,
                "outputSha256": digest(raw), "witnesses": [test["name"]],
                "provenance": "SOURCE_BOUND_NATIVE_OBSERVATION"}
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError):
        return None


def evaluate_report(root, scope, report):
    required = required_checks(scope)
    reasons = []
    if not isinstance(report, dict) or report.get("schema") != 1:
        return {"status": "NOT_RUN", "reasons": ["ENGINEERING_OBSERVATION_REQUIRED"], "packages": {}}
    if report.get("sourceFingerprint") != source_fingerprint(root):
        reasons.append("SOURCE_CHANGED")
    if report.get("scopeSha256") != digest((root / SCOPE).read_bytes()):
        reasons.append("SCOPE_CHANGED")
    if report.get("environment") != "pinned":
        reasons.append("DIAGNOSTIC_ENVIRONMENT_ONLY")
    results = report.get("checks")
    if not isinstance(results, dict) or set(results) != required:
        reasons.append("CHECK_SET_INCOMPLETE")
        results = results if isinstance(results, dict) else {}
    if isinstance(results, dict) and NATIVE in required:
        native = native_windows_observation(root)
        if native is None or results.get(NATIVE) != native:
            reasons.append("NATIVE_WINDOWS_OBSERVATION_STALE")
    packages = {}
    witness_specs = scope.get("witnesses", {})
    for ident, spec in scope["packages"].items():
        failed = sorted(c for c in spec["checks"] if not valid_result(results.get(c)))
        missing = []
        for original in spec["originalUnmatched"]:
            witness = witness_specs.get(original)
            if not witness:
                missing.append(original)
                continue
            check, name = witness["check"], witness["name"]
            row = results.get(check, {})
            if not valid_result(row) or name not in row.get("witnesses", []):
                missing.append(original)
        packages[ident] = {"status": "PASS" if not failed and not missing else "INCOMPLETE",
                           "failedChecks": failed, "unobservedLocalWitnesses": missing,
                           "external": spec["external"]}
    if not valid_result(results.get(MANDATORY)):
        reasons.append("MANDATORY_PRODUCT_GATES_INCOMPLETE")
    if any(p["status"] != "PASS" for p in packages.values()):
        reasons.append("LOCAL_PACKAGE_CHECKS_INCOMPLETE")
    return {"status": "PREPARED" if not reasons else "NO_GO", "reasons": reasons, "packages": packages}


def assess_engineering(root, legacy, backlog, trust=None, report_path=None):
    """Original signatures and real-world evidence remain independently required."""
    scope = read_scope(root)
    path = Path(report_path) if report_path else root / REPORT
    try:
        report = json.loads(path.read_text()) if path.is_file() else None
        local = evaluate_report(root, scope, report)
    except (OSError, ValueError, TypeError):
        local = {"status": "NO_GO", "reasons": ["ENGINEERING_OBSERVATION_INVALID"], "packages": {}}
    rows = legacy["engineering"]
    invalid = [r["id"] for r in rows if r["candidate"].get("valid") is not True]
    if invalid:
        local["status"] = "NO_GO"
        local["reasons"].append("CANDIDATE_INTEGRITY_INVALID")
    local["invalidCandidates"] = invalid
    project = backlog.Project(root)
    with project.lock(exclusive=False):
        tasks = project.load()
        ctx = backlog.Context(project, tasks, trust_path=trust)
        done = all(ctx.is_done(i) for i in PACKAGE_IDS)
        ext_done = {g: ctx.is_done(i) for g, i in
                    (("G1", "QA-0520"), ("G2", "QA-0521"), ("G3", "QA-0522"))}
    external = legacy["externalEvidence"]
    technical = local["status"] == "PREPARED"
    export_clear = legacy["export_review"].get("pendingPathReviews") == []
    ready = technical and done and export_clear and ext_done["G1"] and external["G1"]["verified"]
    pilot = ready and ext_done["G2"] and external["G2"]["verified"]
    release = (pilot and ext_done["G3"] and external["G3"]["verified"]
               and legacy["originals_verified"])
    gates = {"G0": "PREPARED" if technical else "NO_GO",
             "G1": "READY_TO_ACCEPT" if ready else "EXTERNAL_PENDING" if technical else "WAITING_FOR_ENGINEERING",
             "G2": "REAL_PILOT_ACCEPTED" if pilot else "NOT_VERIFIED",
             "G3": "FULL_RELEASE" if release else "NOT_VERIFIED"}
    return {"schema": "first-client-scoped-readiness-v2", "gates": gates,
            "engineering": local, "externalEvidence": external,
            "nativeEngineeringReviewsComplete": done,
            "originalsVerified": legacy["originals_verified"],
            "originalCertificationGates": legacy["gates"],
            "externalActionsAuthorized": False,
            "note": "Local engineering observations do not certify original contracts or authorize live actions."}
