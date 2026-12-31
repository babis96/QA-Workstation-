#!/usr/bin/env python3
"""Compare pinned source tasks and Git refs without certifying product behavior."""
import argparse
import hashlib
import json
import subprocess
from pathlib import Path

BASE = "50355ba15c0a59529e06818193b29df539ecc75c"
PLAN = "85b252a022659408a8f1c8e80c4370eeb0c08e5e"
FOCUS = {
    "origin/implementation/product-completion-20261226": "Reuse product foundation",
    "origin/fix/client-report-staging-20261231": "Preserve V4 and staging controls",
    "origin/feature/qa-operator-dashboard-20261230": "Port additive operator components only",
    "origin/integration/aster-blind-benchmark-20261230": "Reuse isolated benchmark evidence and tests selectively",
    "origin/implementation/customer-onboarding-20261231": "Port private onboarding components selectively",
    "origin/launch/first-paid-pilot": "Review pilot contracts without replacing V4",
    "origin/main": "Read only; no integration into main",
}
def raw(*args):
    return subprocess.check_output(["git", *args], stderr=subprocess.PIPE)
def git(*args):
    return raw(*args).decode().strip()
def sha(data):
    return hashlib.sha256(data).hexdigest()

def audit():
    base = git("rev-parse", BASE + "^{commit}")
    refs = git("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin").splitlines()
    inventory = []
    for ref in refs:
        try:
            head = git("rev-parse", "--verify", ref + "^{commit}")
            left, right = map(int, git("rev-list", "--left-right", "--count", base + "..." + head).split())
            merge_base = git("merge-base", base, head)
            row = {"ref": ref, "commit": head, "baselineOnly": left,
                   "refOnly": right, "mergeBase": merge_base}
            if ref in FOCUS:
                paths = sorted(filter(None, raw("diff", "--name-only", "-z", base, head).decode().split("\0")))
                row.update(changedPaths=paths, decision=FOCUS[ref])
            else:
                row["decision"] = "Historical ref; inspect before adopting changes"
            inventory.append(row)
        except subprocess.CalledProcessError:
            inventory.append({"ref": ref, "status": "UNAVAILABLE"})
    tasks = json.loads(raw("show", PLAN + ":config/first-client-completion.json"))["mapping"]
    records = []
    for row in tasks:
        data = raw("show", base + ":.backlog/tasks/" + row["id"] + ".json")
        task = json.loads(data)
        if task["revision"] != row["source_revision"] or task["status"] != row["source_status"]:
            raise ValueError("BASELINE_TASK_MISMATCH " + row["id"])
        records.append({"id": row["id"], "package": row["package"],
                        "revision": task["revision"], "status": task["status"],
                        "sourceSha256": sha(data)})
    if len({r["id"] for r in records}) != len(records):
        raise ValueError("DUPLICATE_SOURCE_ID")
    return {"version": 1, "baseline": base, "plan": PLAN, "baselineTaskCount": len(records),
            "refs": inventory, "tasks": records,
            "decision": "Use the V4 baseline; compare divergent feature changes individually.",
            "certifiesProduct": False}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    output = json.dumps(audit(), ensure_ascii=False, indent=2) + "\n"
    if args.out:
        args.out.write_text(output, encoding="utf-8")
    else:
        print(output, end="")
