"""Read-only first-client gate assessment using the native backlog and Git evidence.

Candidate integrity is a preparation check. Only native verified task results
can open the acceptance, pilot or release gates.
"""
import hashlib
import json
import re
import subprocess
from pathlib import Path

SHA = re.compile(r"[a-f0-9]{64}\Z")
COMMIT = re.compile(r"[a-f0-9]{40}\Z")
PACKAGE_IDS = [f"QA-{n:04d}" for n in range(501, 520)]


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], stderr=subprocess.DEVNULL, timeout=30)


def safe_bytes(root, name):
    if not isinstance(name, str) or not re.fullmatch(r"[A-Za-z0-9._/-]+", name):
        raise ValueError("UNSAFE_PATH")
    parts = name.split("/")
    if any(p in ("", ".", "..") for p in parts):
        raise ValueError("UNSAFE_PATH")
    target = root.joinpath(*parts)
    if target.is_symlink() or target.resolve() != target or not target.is_file() or target.stat().st_size > 16_000_000:
        raise ValueError("UNSAFE_PATH")
    git(root, "ls-files", "--error-unmatch", "--", name)
    return target.read_bytes()


def sha(data):
    return hashlib.sha256(data).hexdigest()


def candidate_integrity(root, package_id, expected_ids):
    """Check committed source and current artifacts without executing candidate code."""
    try:
        candidate = json.loads(safe_bytes(root, f".backlog/evidence/{package_id}-candidate.json"))
        if (candidate.get("schema_version") != 1 or candidate.get("package_id") != package_id
                or candidate.get("status") != "CANDIDATE_EVIDENCE_READY"):
            raise ValueError("CANDIDATE_MISSING")
        commit = candidate["source_commit"]
        if not isinstance(commit, str) or not COMMIT.fullmatch(commit):
            raise ValueError("SOURCE_INVALID")
        git(root, "merge-base", "--is-ancestor", commit, "HEAD")
        artifacts = candidate["artifacts"]
        if not isinstance(artifacts, list) or not artifacts:
            raise ValueError("ARTIFACTS_MISSING")
        seen = set()
        for item in artifacts:
            name, digest = item["path"], item["sha256"]
            current = safe_bytes(root, name)
            if name in seen or not isinstance(digest, str) or not SHA.fullmatch(digest):
                raise ValueError("ARTIFACT_INVALID")
            if sha(current) != digest or sha(git(root, "show", f"{commit}:{name}")) != digest:
                raise ValueError("ARTIFACT_STALE")
            seen.add(name)
        runs = candidate["verification"]
        if not isinstance(runs, list) or not runs:
            raise ValueError("RUNS_MISSING")
        observed = set()
        for run in runs:
            if (not isinstance(run.get("command"), str) or not run["command"].strip()
                    or type(run.get("exit_code")) is not int or run["exit_code"] != 0
                    or type(run.get("executed")) is not int or run["executed"] < 1
                    or type(run.get("failed")) is not int or run["failed"] != 0
                    or type(run.get("skipped")) is not int or run["skipped"] != 0):
                raise ValueError("RUN_INVALID")
            log = run["log_path"]
            if not isinstance(log, str) or not log.startswith(".backlog/evidence/logs/"):
                raise ValueError("LOG_CHANGED")
            log_bytes = safe_bytes(root, log)
            if sha(log_bytes) != run["log_sha256"]:
                raise ValueError("LOG_CHANGED")
            if expected_ids is not None:
                names = run.get("names")
                lines = log_bytes.decode("utf-8").splitlines()
                if (not isinstance(names, list) or len(names) != run["executed"]
                        or len(set(names)) != len(names) or any(
                            not isinstance(name, str) or not any(
                                line.startswith("✔ " + name + " (") or line == "✔ " + name
                                for line in lines) for name in names)):
                    raise ValueError("NAMED_RUN_INVALID")
                observed.update(names)
        if expected_ids is not None:
            rows = candidate.get("coverage")
            if not isinstance(rows, list) or len(rows) != len(expected_ids):
                raise ValueError("COVERAGE_INCOMPLETE")
            ids = [row.get("id") for row in rows if isinstance(row, dict)]
            if len(ids) != len(rows) or set(ids) != set(expected_ids):
                raise ValueError("COVERAGE_INCOMPLETE")
            if any(not row.get("disposition") or not row.get("remaining") for row in rows):
                raise ValueError("COVERAGE_INCOMPLETE")
            witness_hashes = {}
            for row in rows:
                for evidence in row.get("evidence", []):
                    path = evidence["path"]
                    if path not in witness_hashes:
                        current = sha(safe_bytes(root, path))
                        if current != sha(git(root, "show", f"{commit}:{path}")):
                            raise ValueError("WITNESS_SOURCE_CHANGED")
                        witness_hashes[path] = current
                    name = evidence.get("namedCheck")
                    if name is not None and name not in observed:
                        raise ValueError("COVERAGE_WITNESS_MISSING")
        return {"valid": True, "reason": "CANDIDATE_INTEGRITY_ONLY",
                "engineeringComplete": candidate.get("engineering_complete") is True}
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError, json.JSONDecodeError):
        return {"valid": False, "reason": "CANDIDATE_MISSING_STALE_OR_INVALID"}


def evaluate_gates(engineering, approved, pilot, commercial, originals, export_reviews_clear=True):
    def prepared_package(row):
        candidate = row.get("candidate", {})
        done = row.get("status") == "done" and row.get("effective") == "done"
        awaiting = (row.get("status") == "awaiting_verification"
                    and row.get("effective") == "awaiting_verification")
        # The baseline is an inventory verified under its own acceptance rules.
        # All other packages need complete, current engineering evidence even
        # when a native receipt has already marked the task done.
        if row["id"] == "QA-0501":
            return candidate.get("valid") is True and done
        return (candidate.get("valid") is True and (done or awaiting)
                and candidate.get("engineeringComplete") is True)

    prepared = (len(engineering) == len(PACKAGE_IDS)
                and {r["id"] for r in engineering} == set(PACKAGE_IDS)
                and all(prepared_package(row) for row in engineering))
    ready = prepared and all(row["effective"] == "done" for row in engineering) and approved and export_reviews_clear
    accepted = ready and pilot
    released = accepted and commercial and originals
    return {"G0": "PREPARED" if prepared else "NO_GO",
            "G1": "READY_TO_ACCEPT" if ready else "NO_GO",
            "G2": "REAL_PILOT_ACCEPTED" if accepted else "NOT_VERIFIED",
            "G3": "FULL_RELEASE" if released else "NO_GO"}


def assess(root, backlog, trust=None, external_evidence=None):
    from scripts.independent_product_audit import audit_export_inventory
    project = backlog.Project(root)
    with project.lock(exclusive=False):
        tasks = project.load()
        ctx = backlog.Context(project, tasks, trust_path=trust)
        route = json.loads(safe_bytes(root, "config/first-client-completion.json"))["mapping"]
        engineering = []
        for ident in PACKAGE_IDS:
            task = tasks[ident]
            effective = ctx.state(task)
            expected = {r["id"] for r in route if r["package"] == ident}
            # Baseline inventory has a dedicated aggregate coverage record.
            candidate = candidate_integrity(root, ident, None if ident == "QA-0501" else expected)
            engineering.append({"id": ident, "status": task["status"], "effective": effective,
                                "candidate": candidate})
        original_ids = [r["id"] for r in route if r["namespace"] in ("requirement", "checkpoint")]
        originals = bool(original_ids) and all(ctx.is_done(i) for i in original_ids)
        export_review = audit_export_inventory(root)
        export_clear = ("pendingPathReviews" in export_review and not export_review["pendingPathReviews"])
        from lib.first_client_external_evidence import assess_external
        commit = git(root, "rev-parse", "HEAD").decode().strip()
        clean = not git(root, "status", "--porcelain", "--untracked-files=normal").strip()
        external = assess_external(root, backlog, external_evidence if clean else None, trust, commit)
        if not clean:
            external = {g: {"verified": False, "reason": "WORKTREE_DIRTY"} for g in external}
        gates = evaluate_gates(engineering, ctx.is_done("QA-0520") and external["G1"]["verified"],
                               ctx.is_done("QA-0521") and external["G2"]["verified"],
                               ctx.is_done("QA-0522") and external["G3"]["verified"], originals, export_clear)
        return {"schema": "first-client-readiness-v1", "gates": gates, "engineering": engineering,
                "externalEvidence": external,
                "originals_verified": originals, "export_review": export_review,
                "external_actions_authorized": False,
                "note": "Candidate integrity is not certification. Live actions require separate authorization."}
