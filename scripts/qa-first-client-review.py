#!/usr/bin/env python3
"""Read-only, source-bound review checklist. It never signs or promotes tasks."""
import argparse
import hashlib
import importlib.util
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("qa_backlog_review", ROOT / ".backlog/backlog.py")
bp = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(bp)
DEFAULT = [f"QA-010{i}" for i in range(1, 7)] + [f"QA-020{i}" for i in range(1, 9)] + [
    f"QA-{i:04d}" for i in range(501, 525)]

def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], text=True,
                                   stderr=subprocess.DEVNULL).strip()

def batch_digest(value):
    return hashlib.sha256(bp.canonical(value)).hexdigest()

def snapshot(root, ids, trust=None):
    if not ids or len(ids) != len(set(ids)) or any(not __import__("re").fullmatch(r"QA-\d{4}(?:-\d{2})?", i) for i in ids):
        raise ValueError("INVALID_REVIEW_IDS")
    project = bp.Project(root)
    with project.lock(exclusive=False):
        tasks = project.load()
        ctx = bp.Context(project, tasks, trust_path=trust)
        head, tree = git(root, "rev-parse", "HEAD"), git(root, "rev-parse", "HEAD^{tree}")
        clean = not git(root, "status", "--porcelain", "--untracked-files=normal")
        rows = []
        for ident in sorted(ids):
            if ident not in tasks:
                raise ValueError("UNKNOWN_REVIEW_ID")
            task = tasks[ident]
            checks = ctx.checks(task)
            prerequisites = ctx.prerequisites(task)
            rows.append({"id": ident, "title": task["title"], "revision": task["revision"],
                         "status": task["status"], "effective": ctx.state(task),
                         "verification": task["verification"], "taskHash": bp.digest(task),
                         "checks": checks, "prerequisites": prerequisites,
                         "readyForReview": clean and task["status"] == "awaiting_verification"
                         and task["verification"] != "self" and prerequisites is not None
                         and all(c["pass"] for c in checks)})
    value = {"schema": "qa-first-client-review-v1", "head": head, "tree": tree,
             "clean": clean, "tasks": rows}
    return {**value, "batchSha256": batch_digest(value)}

def render(report):
    lines = ["# First-client independent review", "",
             "Source commit " + report["head"], "Batch SHA-256 " + report["batchSha256"],
             "Clean worktree " + str(report["clean"]), "",
             "This is a checklist. Review original acceptance, executed logs and evidence before signing.", ""]
    for row in report["tasks"]:
        lines += [f"## {row['id']} · {row['title']}",
                  f"Revision {row['revision']} · {row['effective']} · {row['verification']}",
                  "Ready for review " + str(row["readyForReview"])]
        lines += [f"- {c['id']} {'observed' if c['pass'] else 'unresolved'} · {c['detail']}"
                  for c in row["checks"]]
        lines.append("")
    return "\n".join(lines)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ids", nargs="+", default=DEFAULT)
    parser.add_argument("--trust", help="absolute protected trust policy, if independently enrolled")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--expect-batch", help="reject a changed or dirty review batch")
    args = parser.parse_args()
    report = snapshot(ROOT, args.ids, args.trust)
    if args.expect_batch and (not report["clean"] or report["batchSha256"] != args.expect_batch):
        raise ValueError("REVIEW_BATCH_CHANGED_OR_DIRTY")
    print(json.dumps(report, indent=2) if args.json else render(report))
    return 0

if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, bp.Error, OSError, subprocess.SubprocessError) as exc:
        print("REVIEW_FAILED", str(exc), file=sys.stderr)
        sys.exit(2)
