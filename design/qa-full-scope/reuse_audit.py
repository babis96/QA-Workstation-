#!/usr/bin/env python3
"""Build a source-bound reuse inventory for the full-scope QA plan.

Candidate links are discovery hints, not semantic equivalence or ownership.
The audit deliberately reports unresolved mappings instead of promoting them
to verified reuse.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import io
import json
from collections import defaultdict
from pathlib import Path, PurePosixPath
import subprocess
import sys


PROTECTED_PATHS = (
    ".backlog/tasks/QA-0000.json",
    ".backlog/tasks/QA-0014.json",
    ".backlog/tasks/QA-0507.json",
    ".backlog/tasks/QA-0519.json",
    ".backlog/tasks/QA-0521.json",
    ".backlog/tasks/QA-0522.json",
    "design/FIRST_CLIENT_COMPLETION_MASTER_PLAN.md",
    "design/FIRST_CLIENT_COMPLETION_PLAN_VALIDATION.md",
    "design/QA_COMMERCIAL_READINESS_TB021_028.md",
)


class AuditError(Exception):
    """Raised when the frozen baseline or inventory is inconsistent."""


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def git(repo: Path, *args: str, check: bool = True) -> bytes:
    result = subprocess.run(
        ["git", "-C", str(repo), *args],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=False,
    )
    if check and result.returncode:
        raise AuditError(result.stderr.decode("utf-8", "replace").strip())
    return result.stdout


def safe_repo_path(value: str) -> str:
    path = PurePosixPath(value)
    if not value or path.is_absolute() or ".." in path.parts or "\\" in value:
        raise AuditError(f"unsafe repository path: {value!r}")
    return path.as_posix()


def pinned_blob(repo: Path, commit: str, path: str) -> bytes | None:
    path = safe_repo_path(path)
    result = subprocess.run(
        ["git", "-C", str(repo), "show", f"{commit}:{path}"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=False,
    )
    return result.stdout if result.returncode == 0 else None


def parse_csv(data: bytes, source: str) -> list[dict[str, str]]:
    try:
        return list(csv.DictReader(io.StringIO(data.decode("utf-8-sig", "strict"))))
    except (UnicodeError, csv.Error) as exc:
        raise AuditError(f"invalid CSV {source}: {exc}") from exc


def id_from_task_file(data: bytes, path: str) -> str:
    try:
        task = json.loads(data)
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise AuditError(f"invalid native task {path}: {exc}") from exc
    task_id = task.get("id")
    if not isinstance(task_id, str) or Path(path).stem != task_id:
        raise AuditError(f"task identity mismatch at {path}")
    return task_id


def ids_from_text(values: str) -> list[str]:
    return values.split() if values else []


def source_hash_status(expected: str, actual: str | None) -> str:
    if actual is None:
        return "MISSING"
    return "MATCH" if expected == actual else "MISMATCH"


def duplicate_confirmed_owners(rows: list[dict[str, object]]) -> dict[str, list[str]]:
    owners: dict[str, list[str]] = defaultdict(list)
    for row in rows:
        owner = str(row.get("confirmed_owner_id", "")).strip()
        if owner and owner != "UNASSIGNED":
            owners[owner].append(str(row.get("capability_id", "")))
    return {owner: sorted(caps) for owner, caps in owners.items() if len(caps) > 1}


def protected_snapshot(repo: Path, commit: str) -> dict[str, str]:
    snapshot: dict[str, str] = {}
    for path in PROTECTED_PATHS:
        blob = pinned_blob(repo, commit, path)
        if blob is None:
            raise AuditError(f"protected baseline file is missing at {commit}: {path}")
        snapshot[path] = sha256(blob)
    return snapshot


def changed_worktree_paths(repo: Path) -> list[str]:
    raw = git(repo, "status", "--porcelain=v1", "--untracked-files=all")
    paths = []
    for line in raw.decode("utf-8", "replace").splitlines():
        if len(line) < 4:
            continue
        path = line[3:]
        if " -> " in path:
            path = path.split(" -> ", 1)[1]
        paths.append(path)
    return sorted(set(paths))


def allowed_change(path: str) -> bool:
    return (
        path.startswith("design/qa-full-scope/")
        or path.startswith("tests/qa-full-scope/")
        or path.startswith(".backlog/tasks/QAFS-")
        or path.startswith(".backlog/tasks/QF-")
        or path == ".backlog/evidence/QAFS-001.json"
        or path.startswith(".backlog/evidence/QAFS-001/")
    )


def write_csv(path: Path, rows: list[dict[str, object]], fields: list[str]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)


def build(repo: Path, output_dir: Path) -> dict[str, object]:
    repo = repo.resolve(strict=True)
    output_dir = output_dir.resolve()
    matrix_path = "design/qa-full-scope/coverage-matrix.csv"
    matrix_data = (repo / matrix_path).read_bytes()
    capabilities = parse_csv(matrix_data, matrix_path)
    if len(capabilities) != 169:
        raise AuditError(f"expected 169 capability rows; found {len(capabilities)}")
    capability_ids = [r.get("capability_id", "") for r in capabilities]
    task_ids = [r.get("implementation_task", "") for r in capabilities]
    if len(set(capability_ids)) != len(capability_ids) or len(set(task_ids)) != len(task_ids):
        raise AuditError("duplicate capability or implementation task ID")

    commits = {r["source_commit"] for r in capabilities if r.get("source_commit")}
    if len(commits) != 1:
        raise AuditError(f"expected one pinned source commit; found {sorted(commits)}")
    baseline_commit = next(iter(commits))
    git(repo, "cat-file", "-e", f"{baseline_commit}^{{commit}}")
    head = git(repo, "rev-parse", "HEAD").decode().strip()
    branch = git(repo, "branch", "--show-current").decode().strip()
    design_ref = "origin/design/qa-full-scope-master-plan-20270102"
    starting_head = git(repo, "merge-base", "HEAD", design_ref).decode().strip()
    main_ref = subprocess.run(
        ["git", "-C", str(repo), "rev-parse", "--verify", "origin/main"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=False,
    )
    main_sha = main_ref.stdout.decode().strip() if main_ref.returncode == 0 else ""

    native_paths = [
        p for p in git(repo, "ls-tree", "-r", "--name-only", baseline_commit, "--", ".backlog/tasks")
        .decode().splitlines()
        if p.endswith(".json")
    ]
    native_ids: set[str] = set()
    for path in native_paths:
        blob = pinned_blob(repo, baseline_commit, path)
        if blob is None:
            raise AuditError(f"could not read pinned task {path}")
        native_ids.add(id_from_task_file(blob, path))

    uqa_path = "design/qa-workstation-2.0/BACKLOG.csv"
    uqa_blob = pinned_blob(repo, baseline_commit, uqa_path)
    if uqa_blob is None:
        raise AuditError(f"UQA baseline is missing: {uqa_path}")
    uqa_rows = parse_csv(uqa_blob, uqa_path)
    uqa_ids = {row.get("id", "") for row in uqa_rows if row.get("id")}

    native_candidate_to_caps: dict[str, set[str]] = defaultdict(set)
    uqa_candidate_to_caps: dict[str, set[str]] = defaultdict(set)
    for row in capabilities:
        for candidate in ids_from_text(row.get("candidate_native_ids", "")):
            native_candidate_to_caps[candidate].add(row["capability_id"])
        for candidate in ids_from_text(row.get("candidate_uqa_ids", "")):
            uqa_candidate_to_caps[candidate].add(row["capability_id"])

    overlap_native = {key: value for key, value in native_candidate_to_caps.items() if len(value) > 1}
    overlap_uqa = {key: value for key, value in uqa_candidate_to_caps.items() if len(value) > 1}
    reuse_rows: list[dict[str, object]] = []
    hash_mismatches: list[str] = []
    missing_native: list[str] = []
    missing_uqa: list[str] = []
    for row in capabilities:
        source_path = row.get("source_path", "")
        pinned_sha = row.get("source_text_sha256", "")
        pinned_state = "NO_SOURCE_ANCHOR"
        current_sha = ""
        if source_path:
            source_path = safe_repo_path(source_path)
            blob = pinned_blob(repo, baseline_commit, source_path)
            if blob is None:
                pinned_state = "PINNED_SOURCE_MISSING"
            elif source_hash_status(pinned_sha, sha256(blob)) == "MISMATCH":
                pinned_state = "PINNED_HASH_MISMATCH"
            else:
                current = repo / source_path
                if current.is_file():
                    current_sha = sha256(current.read_bytes())
                    pinned_state = "PIN_MATCH" if current_sha == pinned_sha else "WORKTREE_SOURCE_CHANGED"
                else:
                    pinned_state = "WORKTREE_SOURCE_MISSING"
            if pinned_state != "PIN_MATCH":
                hash_mismatches.append(row["capability_id"] + ":" + pinned_state)

        test_path = safe_repo_path(row["test_file"]) if row.get("test_file") else ""
        test_base_exists = bool(test_path and pinned_blob(repo, baseline_commit, test_path) is not None)
        test_worktree_exists = bool(test_path and (repo / test_path).is_file())
        native_candidates = ids_from_text(row.get("candidate_native_ids", ""))
        uqa_candidates = ids_from_text(row.get("candidate_uqa_ids", ""))
        missing_native.extend(i for i in native_candidates if i not in native_ids)
        missing_uqa.extend(i for i in uqa_candidates if i not in uqa_ids)

        if pinned_state in ("PINNED_SOURCE_MISSING", "PINNED_HASH_MISMATCH", "WORKTREE_SOURCE_CHANGED", "WORKTREE_SOURCE_MISSING"):
            disposition = "HOLD_STALE_OR_MISSING_SOURCE"
        elif row.get("baseline_state") == "NO_ANCHOR_IDENTIFIED":
            disposition = "NO_CANDIDATE_IDENTIFIED_REVIEW_REQUIRED"
        elif row.get("baseline_state") == "DESIGN_ANCHOR":
            disposition = "DESIGN_CANDIDATE_REVIEW_REQUIRED"
        elif row.get("test_file"):
            disposition = "PARTIAL_TEST_CANDIDATE_REVIEW_REQUIRED"
        else:
            disposition = "SOURCE_CANDIDATE_REVIEW_REQUIRED"
        reuse_rows.append({
            "capability_id": row["capability_id"],
            "implementation_task": row["implementation_task"],
            "domain": row["domain"],
            "capability": row["title"],
            "baseline_state": row["baseline_state"],
            "baseline_commit": baseline_commit,
            "source_path": source_path,
            "expected_source_sha256": pinned_sha,
            "current_source_sha256": current_sha,
            "source_check": pinned_state,
            "test_file": test_path,
            "test_exists_at_baseline": str(test_base_exists).lower(),
            "test_exists_in_worktree": str(test_worktree_exists).lower(),
            "candidate_uqa_ids": " ".join(uqa_candidates),
            "candidate_native_ids": " ".join(native_candidates),
            "candidate_mapping_status": row.get("candidate_mapping_status", ""),
            "confirmed_owner_id": "",
            "reuse_disposition": disposition,
            "semantic_review": "PENDING",
        })

    crosswalk_rows: list[dict[str, object]] = []
    for system, ids, mapping in (
        ("NATIVE", native_ids, native_candidate_to_caps),
        ("UQA_DESIGN", uqa_ids, uqa_candidate_to_caps),
    ):
        for item in sorted(ids):
            candidate_caps = sorted(mapping.get(item, set()))
            crosswalk_rows.append({
                "system": system,
                "existing_id": item,
                "candidate_capability_ids": " ".join(candidate_caps),
                "candidate_count": len(candidate_caps),
                "mapping_status": "SHORTLIST_ONLY" if candidate_caps else "NO_SHORTLIST_MATCH",
                "semantic_equivalence": "UNREVIEWED",
                "implementation_owner": "UNASSIGNED",
            })

    protected = protected_snapshot(repo, baseline_commit)
    baseline_file = output_dir / "baseline.json"
    if baseline_file.is_file():
        try:
            frozen = json.loads(baseline_file.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, UnicodeDecodeError) as exc:
            raise AuditError(f"invalid frozen baseline.json: {exc}") from exc
        if frozen.get("baseline_commit") != baseline_commit or frozen.get("starting_head") != starting_head:
            raise AuditError("frozen baseline identity changed; use an explicit baseline revision")
        if frozen.get("protected_file_sha256") != protected:
            raise AuditError("protected commercial baseline digest changed")
        frozen_main_sha = frozen.get("origin_main_sha", "")
    else:
        frozen_main_sha = main_sha
    protected_worktree: dict[str, str] = {}
    protected_differences: list[str] = []
    for path, expected in protected.items():
        file_path = repo / path
        current = sha256(file_path.read_bytes()) if file_path.is_file() else "MISSING"
        protected_worktree[path] = current
        if current != expected:
            protected_differences.append(path)

    changed = changed_worktree_paths(repo)
    scope_violations = [path for path in changed if not allowed_change(path)]
    owner_duplicates = duplicate_confirmed_owners(reuse_rows)
    if missing_native or missing_uqa or hash_mismatches or protected_differences or scope_violations or owner_duplicates:
        result_status = "FAIL"
    else:
        result_status = "PASS_WITH_SEMANTIC_REVIEW_PENDING"

    audit = {
        "schema_version": "1.0",
        "status": result_status,
        "scope": "QA full-scope web/API/SaaS and backend capability inventory; candidate links are not ownership",
        "baseline_commit": baseline_commit,
        "starting_head": starting_head,
        "branch": branch,
        "head": head,
        "origin_main_sha": frozen_main_sha,
        "capability_count": len(capabilities),
        "native_id_count": len(native_ids),
        "uqa_id_count": len(uqa_ids),
        "native_candidate_id_count": len(native_candidate_to_caps),
        "uqa_candidate_id_count": len(uqa_candidate_to_caps),
        "native_candidate_overlaps": {k: sorted(v) for k, v in sorted(overlap_native.items())},
        "uqa_candidate_overlaps": {k: sorted(v) for k, v in sorted(overlap_uqa.items())},
        "confirmed_owner_duplicates": owner_duplicates,
        "missing_native_candidates": sorted(set(missing_native)),
        "missing_uqa_candidates": sorted(set(missing_uqa)),
        "source_hash_mismatches": sorted(hash_mismatches),
        "protected_file_baseline_sha256": protected,
        "protected_file_worktree_sha256": protected_worktree,
        "protected_file_differences": sorted(protected_differences),
        "changed_path_count": len(changed),
        "changed_path_samples": changed[:12],
        "scope_violations": sorted(scope_violations),
        "verified_semantic_mappings": 0,
        "confirmed_implementation_owners": sum(bool(r["confirmed_owner_id"]) for r in reuse_rows),
        "interpretation": "Shortlists only; semantic review and historical proof inspection are still required before assigning ownership or claiming reuse.",
    }

    output_dir.mkdir(parents=True, exist_ok=True)
    write_csv(output_dir / "reuse-ledger.csv", reuse_rows, list(reuse_rows[0]))
    write_csv(output_dir / "existing-id-crosswalk.csv", crosswalk_rows, list(crosswalk_rows[0]))
    if not baseline_file.is_file():
        baseline_file.write_text(
            json.dumps({
                "schema_version": "1.0",
                "baseline_commit": baseline_commit,
                "branch": branch,
                "starting_head": starting_head,
                "origin_main_sha": main_sha,
                "protected_file_sha256": protected,
                "sales_independence": "No baseline commercial file may change on the full-scope implementation branch.",
            }, indent=2, sort_keys=True) + "\n",
            encoding="utf-8",
        )
    (output_dir / "reuse-audit.json").write_text(
        json.dumps(audit, indent=2, sort_keys=True) + "\n", encoding="utf-8"
    )
    return audit


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, default=Path.cwd())
    parser.add_argument("--out-dir", type=Path, default=Path("design/qa-full-scope"))
    args = parser.parse_args(argv)
    try:
        audit = build(args.repo, args.out_dir if args.out_dir.is_absolute() else args.repo / args.out_dir)
    except (AuditError, OSError, ValueError) as exc:
        print(f"FAIL: {exc}", file=sys.stderr)
        return 2
    print(json.dumps({
        "status": audit["status"],
        "capabilities": audit["capability_count"],
        "native_ids": audit["native_id_count"],
        "uqa_ids": audit["uqa_id_count"],
        "source_hash_mismatches": len(audit["source_hash_mismatches"]),
        "protected_file_differences": len(audit["protected_file_differences"]),
        "scope_violations": len(audit["scope_violations"]),
        "semantic_review": "pending",
    }, indent=2))
    return 2 if audit["status"] == "FAIL" else 0


if __name__ == "__main__":
    raise SystemExit(main())
