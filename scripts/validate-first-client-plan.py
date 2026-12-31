#!/usr/bin/env python3
"""Validate the routing plan; never certifies readiness or product execution."""
import argparse
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
def read(path):
    return json.loads(path.read_text(encoding="utf-8"))

def validate(root, baseline_only=False):
    plan = read(root / "config/first-client-completion.json")
    packages = plan["packages"]
    mapping = plan["mapping"]
    records = {p.stem: read(p) for p in (root / ".backlog/tasks").glob("*.json")}
    ids = {p["id"] for p in packages}
    assert ids == {f"QA-{n:04d}" for n in range(501, 525)}
    assert len(packages) == len(ids)
    assert len(mapping) == len({m["id"] for m in mapping}) == 432
    ns = {"requirement": set(), "checkpoint": set(), "existing_task": set()}
    for m in mapping:
        i = m["id"]
        assert m["package"] in ids and i in records, i
        assert records[i]["revision"] >= m["source_revision"], i
        if baseline_only:
            assert records[i]["revision"] == m["source_revision"], i
            assert records[i]["status"] == m["source_status"], i
        expected = "checkpoint" if i.startswith("FIX-") else "requirement" if re.fullmatch(r"(QBE|UEA|APQA|RIE|ECJA)-[0-9]+", i) else "existing_task"
        assert m["namespace"] == expected, i
        ns[expected].add(i)
    assert len(ns["requirement"]) == 200 and len(ns["checkpoint"]) == 92 and len(ns["existing_task"]) == 140
    assert ns["requirement"] == {i for i in records if re.fullmatch(r"(QBE|UEA|APQA|RIE|ECJA)-[0-9]+", i)}
    assert ns["checkpoint"] == {i for i in records if i.startswith("FIX-")}
    count = {k: sum(m.get("checkpoint_register_status") == k for m in mapping) for k in ("VERIFIED", "PARTIAL", "BLOCKED")}
    assert count == {"VERIFIED": 65, "PARTIAL": 20, "BLOCKED": 7}
    group = records[plan["plan_group"]]
    assert group["parent_id"] == "QA-0000"
    assert group["verification"] == "independent"
    for p in packages:
        task = records[p["id"]]
        assert task["parent_id"] == group["id"]
        assert task["depends_on"] == p["depends_on"]
        assert task["verification"] == p["verification"]
        assert task["limits"]["max_spend_minor"] == 0
        assert p["candidate_output"] in task["outputs"]
        if baseline_only:
            assert task["status"] == "open" and task["revision"] == 1
        for parent in p["execution_predecessors"] + p["depends_on"]:
            assert parent in ids and parent < p["id"], (p["id"], parent)
    assert records["QA-0520"]["depends_on"] == [f"QA-{n:04d}" for n in range(501, 520)]
    assert records["QA-0521"]["depends_on"] == ["QA-0520"]
    assert records["QA-0522"]["depends_on"] == ["QA-0521"]
    for i in ("QA-0520", "QA-0521", "QA-0522"):
        assert records[i]["verification"] == "human"
    return {"routing_valid": True, "baseline_records": len(mapping), "requirements": len(ns["requirement"]), "checkpoints": len(ns["checkpoint"]), "packages": len(packages), "note": "Planning structure only; not product verification."}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--baseline-only", action="store_true", help="Require unchanged legacy snapshot and new unstarted package records.")
    args = parser.parse_args()
    try:
        print(json.dumps(validate(ROOT, args.baseline_only), indent=2))
    except (AssertionError, KeyError, ValueError, OSError) as exc:
        print(f"Invalid first-client plan: {exc}", file=sys.stderr)
        sys.exit(1)
