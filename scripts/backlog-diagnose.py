#!/usr/bin/env python3
"""Explain backlog scheduling without modifying tasks or granting verification."""
import argparse
import importlib.util
import json
import re
from pathlib import Path
import sys
import time

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("qa_backlog", ROOT / ".backlog/backlog.py")
bp = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(bp)


def diagnose(project, tasks, *, now=None, capability=3, actions=None, budget=0, currency="EUR", trust_path=None):
    if capability not in range(4) or type(budget) is not int or budget < 0:
        bp.fail("invalid worker capability or budget")
    if not isinstance(currency, str) or not re.fullmatch(r"[A-Z]{3}", currency):
        bp.fail("invalid currency")
    actions = bp.ACTIONS if actions is None else set(actions)
    if not actions <= bp.ACTIONS:
        bp.fail("invalid worker actions")
    ctx = bp.Context(project, tasks, now=int(time.time()) if now is None else now, trust_path=trust_path)
    rows = []
    for ident, task in sorted(tasks.items()):
        effective = ctx.state(task)
        blockers = []
        if effective == "awaiting_verification":
            blockers.append("VERIFIER_REQUIRED_" + task["verification"].upper())
        elif effective == "blocked":
            blockers.append("EXPLICITLY_BLOCKED")
        elif effective == "waiting":
            deps = bp.edges(task, ctx.children, tasks)
            blockers.extend("DEPENDENCY:" + dep for dep in deps if not ctx.is_done(dep))
        elif effective == "needs_review":
            if bp.checkpoint(task):
                blockers.append("CHECKPOINT_REVIEW:" + task["provenance"]["group"])
            elif bp.legacy(task):
                blockers.append("PHASE_REVIEW:" + task["provenance"]["phase"])
            else:
                blockers.append("REVIEW_REQUIRED")
        elif effective == "in_progress":
            blockers.append("ACTIVE_LEASE")
        elif effective == "stale":
            blockers.append("VERIFICATION_STALE")
        elif effective in ("attempt_limit", "needs_split", "cancelled"):
            blockers.append(effective.upper())
        if effective == "ready":
            if task["required_capability"] > capability:
                blockers.append("CAPABILITY")
            if not set(task["permissions"]) <= actions:
                blockers.append("PERMISSIONS")
            if not bp.budget_covers(task, budget, currency):
                blockers.append("BUDGET")
        dependencies = [{"id": dep, "status": tasks[dep]["status"]}
                        for dep in bp.edges(task, ctx.children, tasks) if not ctx.is_done(dep)]
        row = {"id": ident, "revision": task["revision"], "status": task["status"],
               "effective": effective, "blockers": blockers, "dependencies": dependencies,
               "eligible": effective == "ready" and not blockers}
        if task["status"] == "in_progress" and task["lease"]["expires_at"] <= ctx.now:
            row["expiredLease"] = True
        rows.append(row)
    eligible = sorted((r["id"] for r in rows if r["eligible"]),
                      key=lambda i: (tasks[i]["priority"], -tasks[i]["level"], i))
    counts = {}
    for row in rows:
        counts[row["effective"]] = counts.get(row["effective"], 0) + 1
    return {"schema": "qa-backlog-diagnostic-v1", "counts": counts,
            "eligible": eligible, "tasks": rows}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--trust", type=Path, help="Trusted verifier configuration")
    parser.add_argument("--id")
    parser.add_argument("--capability", type=int, default=3, choices=range(4))
    parser.add_argument("--actions", default="read,edit,test")
    parser.add_argument("--budget-minor", type=int, default=0)
    parser.add_argument("--currency", default="EUR")
    args = parser.parse_args()
    try:
        project = bp.Project(args.root)
        with project.lock():
            tasks = project.load()
            result = diagnose(project, tasks, capability=args.capability,
                              actions=bp.permissions_arg(args.actions),
                              budget=args.budget_minor, currency=args.currency, trust_path=args.trust)
        if args.id:
            selected = [r for r in result["tasks"] if r["id"] == args.id]
            if not selected:
                bp.fail("unknown task: " + args.id)
            result = selected[0]
        print(json.dumps(result, indent=2, ensure_ascii=False))
    except (bp.Error, OSError, ValueError) as error:
        print("Backlog diagnostic failed: " + str(error), file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
