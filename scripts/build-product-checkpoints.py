#!/usr/bin/env python3
"""Build a one-row-per-decision register from the pinned roadmap and evidence."""
import argparse
import collections
import json
import re
from pathlib import Path
root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--check", action="store_true")
args = parser.parse_args()
roadmap = (root / "docs/QA-Product-Roadmap.md").read_text()
evidence = json.loads((root / "config/product-checkpoint-evidence.json").read_text())
fixes = re.findall(r"^- \[ \] \*\*(FIX-\d{3}-\d{2})\*\*\s*(.*)$", roadmap, re.M)
phases = re.findall(r"^- \[ \] \*\*([A-Z]-\d{2})\*\*\s*(.*)$", roadmap, re.M)
if len(fixes) != 92 or len(dict(fixes)) != 92 or len(phases) != 53 or len(dict(phases)) != 53:
    raise SystemExit("ROADMAP_ID_COUNT_MISMATCH")
known = set(dict(fixes))
groups = [set(evidence[k]) for k in ("verified", "partial", "blocked")]
if any(not g <= known for g in groups) or any(groups[i] & groups[j] for i in range(3) for j in range(i)):
    raise SystemExit("CHECKPOINT_STATUS_COLLISION")
if not set(evidence["phases"]) <= set(dict(phases)):
    raise SystemExit("UNKNOWN_PHASE_ID")
for filename in list(evidence["verified"].values()) + [v["evidence"] for v in evidence["partial"].values()]:
    if not (root / filename).is_file():
        raise SystemExit("MISSING_EVIDENCE " + filename)
rows = []
for key, text in fixes:
    if key in evidence["verified"]:
        status, proof, remaining = "VERIFIED", evidence["verified"][key], ""
    elif key in evidence["partial"]:
        status, proof, remaining = "PARTIAL", evidence["partial"][key]["evidence"], evidence["partial"][key]["remaining"]
    elif key in evidence["blocked"]:
        status, proof, remaining = "BLOCKED", "", evidence["blocked"][key]
    else:
        status, proof, remaining = "OPEN", "", "Acceptance evidence has not been recorded."
    rows.append(dict(id=key, description=text, status=status, evidence=proof, remaining=remaining))
packages = []
for key, text in phases:
    state = evidence["phases"].get(key, {"status": "OPEN", "reason": "Acceptance evidence has not been recorded."})
    packages.append(dict(id=key, description=text, **state))
counts = dict(collections.Counter(r["status"] for r in rows))
document = {"version": 1, "checkpointCounts": counts, "checkpoints": rows, "packages": packages}
markdown = ["# Product checkpoint register", "",
    f"Verified FIX checkpoints {counts.get('VERIFIED', 0)}/92. The 53 phase packages are a separate view.",
    "Verification is limited to the local evidence linked for each row. The operational backlog in .backlog/tasks requires separate independent verification. Local fixtures do not certify live customers.", "",
    "| ID | Status | Decision | Evidence or remaining work |", "|---|---|---|---|"]
def cell(s):
    return str(s).replace("|", "\\|").replace("\n", " ")
for row in rows:
    proof = f"[Evidence]({row['evidence']})" if row["evidence"] else ""
    detail = " · ".join(x for x in [proof, row["remaining"]] if x)
    markdown.append(f"| {row['id']} | {row['status']} | {cell(row['description'])} | {cell(detail)} |")
markdown += ["", "## Phase packages", "", "Package acceptance is tracked separately.", "",
    "| ID | Status | Decision | Remaining work |", "|---|---|---|---|"]
for row in packages:
    markdown.append(f"| {row['id']} | {row['status']} | {cell(row['description'])} | {cell(row['reason'])} |")
outputs = {
    "config/product-checkpoints.json": json.dumps(document, indent=2, ensure_ascii=False) + "\n",
    "PRODUCT_CHECKPOINTS.md": "\n".join(markdown) + "\n",
}
for filename, content in outputs.items():
    path = root / filename
    if args.check:
        if not path.exists() or path.read_text() != content:
            raise SystemExit("STALE_REGISTER " + filename)
    else:
        path.write_text(content)
print(f"{counts.get('VERIFIED', 0)}/92 verified; 53 packages; {counts}")
