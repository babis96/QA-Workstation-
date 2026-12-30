#!/usr/bin/env python3
"""Read-only FIX reconciliation, not a checkpoint acceptance verifier."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
REPORT = "certifications/PRODUCT-FIX-COMPLETION-AUDIT.json"
# Explicitly reviewed primary cause for each currently non-verified checkpoint.
# Multiple causes are retained per cluster; none bypasses the operational gate.
CLUSTERS = {
    "traceability": {
        "ids": "FIX-001-02 FIX-008-03",
        "internal": "Review remaining original-ID source, caller and direct test bindings; execute remaining catalog rows; audit active outputs.",
        "external": "Independent semantic acceptance of the original requirements and signed group reviews.",
    },
    "wsl": {
        "ids": "FIX-002-01 FIX-002-02 FIX-002-03",
        "internal": "Validate supplied observations, retain exact source and runtime receipts; local Linux is not WSL.",
        "external": "Authentic enrolled WSL machine observation and separately trusted reviewer.",
    },
    "private_exports": {
        "ids": "FIX-002-05 FIX-002-06 FIX-002-07 FIX-006-06 FIX-007-02 FIX-007-03",
        "internal": "Complete per-exporter adversarial privacy tests, source-byte and scope enforcement, including active output paths; arbitrary image content not established.",
        "external": "Production signer enrollment and independent review of external-use policy.",
    },
    "domain_authority": {
        "ids": "FIX-003-03",
        "internal": "Keep DNS challenge and tamper/replay denial fixtures; integrate proof with real intake only within permitted scope.",
        "external": "Real domain control, independently enrolled representative identity and externally anchored history.",
    },
    "staging": {
        "ids": "FIX-005-01 FIX-005-05 FIX-005-09 FIX-006-11 FIX-007-10 FIX-007-16 FIX-007-19",
        "internal": "Expand local financial and catalog coverage, configured stop enforcement and deployment-provenance/retest error checks.",
        "external": "Authorized merchant staging, real state changes and cleanup, approved production operations and deployed-build provenance.",
    },
    "human_review": {
        "ids": "FIX-006-08 FIX-007-25 FIX-007-32",
        "internal": "Local signed review, rejection, preview digest binding, role and revocation tests.",
        "external": "Enrolled real identity provider, authorized independent reviewer and actual human decision.",
    },
    "delivery": {
        "ids": "FIX-006-10 FIX-007-33",
        "internal": "Keep replay, crash-recovery, multiple finding and private-delivery fixture regressions.",
        "external": "Actual designated-recipient acknowledgement, revocation, expiry and deletion evidence.",
    },
    "commercial": {
        "ids": "FIX-003-12 FIX-008-04 FIX-008-05",
        "internal": "Prepare zero-spend handoff and measurement instrumentation; never substitute fixture duration for operator time.",
        "external": "Approved terms, pricing, tax, real payment, measured operator time and commercial pilot.",
    },
}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read(root, rel):
    path = root / rel
    require(path.is_file() and not path.is_symlink() and path.resolve().is_relative_to(root.resolve()),
            "FIX_FILE_MISSING " + rel)
    return path.read_bytes()


def load(root, rel):
    return json.loads(read(root, rel))


def unique(rows, key, label):
    indexed = {r[key]: r for r in rows}
    require(len(indexed) == len(rows), label)
    return indexed


def classify(checkpoints, clusters):
    by_id = {}
    for group, spec in clusters.items():
        require(spec["internal"] and spec["external"], "FIX_EMPTY_CAUSE " + group)
        for id in spec["ids"].split():
            require(id not in by_id, "FIX_DUPLICATE_CAUSE " + id)
            by_id[id] = group
    outstanding = {id for id, row in checkpoints.items() if row["status"] != "VERIFIED"}
    require(set(by_id) == outstanding, "FIX_CLASSIFICATION_COVERAGE")
    return by_id


def build(root=ROOT, clusters=CLUSTERS):
    register = load(root, "config/product-checkpoints.json")
    checkpoints = unique(register["checkpoints"], "id", "FIX_DUPLICATE_REGISTER")
    tasks = {p.stem: load(root, p.relative_to(root).as_posix())
             for p in sorted((root / ".backlog/tasks").glob("*.json"))}
    imported = {id for id, t in tasks.items() if (t.get("provenance") or {}).get("kind") == "checkpoint"}
    require(len(checkpoints) == 92 and set(checkpoints) == imported, "FIX_ID_COVERAGE")
    require(all(re.fullmatch(r"FIX-00[1-8]-\d\d", i) for i in imported), "FIX_ID_FORMAT")
    counts = dict(Counter(r["status"] for r in checkpoints.values()))
    require(counts == register["checkpointCounts"] and set(counts) == {"VERIFIED", "PARTIAL", "BLOCKED"},
            "FIX_STATUS_COUNTS")
    if clusters is CLUSTERS:
        pending = load(root, "config/product-scoped-ci-proofs.json").get("pendingRetest")
        if pending:
            clusters = dict(clusters, revalidation={
                "ids": " ".join(sorted(set(load(root, "config/product-scoped-ci-proofs.json")["proofs"]) | {"FIX-007-04"})),
                "internal": "Revalidate the changed source with the mandatory primary and independent CI runs.",
                "external": "Independent checkpoint and release approvals remain separate.",
            })
    causes = classify(checkpoints, clusters)
    original = unique(load(root, "config/product-traceability.json")["requirements"], "id", "FIX_DUPLICATE_ORIGINAL")
    trace = unique(load(root, "config/product-implementation-trace.json")["rows"], "id", "FIX_DUPLICATE_TRACE")
    require(len(original) == 200 and set(trace) == set(original), "FIX_ORIGINAL_COVERAGE")
    bound = set()
    binding_count = 0
    for name in ("product-executed-test-evidence", "product-supplemental-test-evidence"):
        rows = load(root, "config/" + name + ".json")["rows"]
        ids = {r["id"] for r in rows}
        require(ids <= set(original) and not ids & bound, "FIX_BINDING_NAMESPACE")
        bound.update(ids)
        binding_count += len(rows)
    reviews = {}
    review_states = {}
    for group in range(1, 9):
        key = f"{group:03}"
        review = load(root, f".backlog/reviews/FIX-{key}.json")
        require(review["group"] == key and not review["unresolved"], "FIX_REVIEW_INCOMPLETE " + key)
        expected = {id for id in imported if id.startswith("FIX-" + key + "-")}
        require(set(review["tasks"]) == expected, "FIX_REVIEW_COVERAGE " + key)
        reviews.update(review["tasks"])
        review_states[f"QA-020{group}"] = tasks[f"QA-020{group}"]["status"]
    rows = []
    for id, row in checkpoints.items():
        task = tasks[id]
        prov = task["provenance"]
        require(task["id"] == id and row["description"] == prov["source_description"],
                "FIX_ORIGINAL_DESCRIPTION " + id)
        # Exact original checkpoint acceptance is not weakened by this audit.
        expected = "Satisfy the original checkpoint: " + row["description"]
        require(any(a["statement"] == expected for a in task["acceptance"]), "FIX_ACCEPTANCE_CHANGED " + id)
        review_id = "QA-020" + str(int(prov["group"]))
        require(review_id in task["depends_on"] and all(d in tasks for d in task["depends_on"]),
                "FIX_REVIEW_DEPENDENCY " + id)
        rel = reviews[id]["related_requirements"]
        require(len(rel) == len(set(rel)) and set(rel) <= set(original), "FIX_RELATED_IDS " + id)
        evidence = row["evidence"]
        rows.append({
            "id": id, "description": row["description"], "engineeringStatus": row["status"],
            "operationalStatus": task["status"], "verification": task["verification"],
            "dependencies": {d: tasks[d]["status"] for d in task["depends_on"]},
            "reviewDisposition": reviews[id]["disposition"], "relatedOriginalIds": rel,
            "relatedIdsWithMappedLocalTests": sorted(set(rel) & bound),
            "remaining": row["remaining"], "primaryCause": causes.get(id),
            "evidence": evidence or None,
            "evidenceSha256": hashlib.sha256(read(root, evidence)).hexdigest() if evidence else None,
        })
    return {
        "version": 1, "scope": "Inventory and evidence reconciliation only; neither CI execution nor independent acceptance.",
        "engineeringCounts": counts, "operationalCounts": dict(Counter(r["operationalStatus"] for r in rows)),
        "groupReviews": review_states,
        "phaseReviews": {f"QA-010{i}": tasks[f"QA-010{i}"]["status"] for i in range(1, 7)},
        "mappedLocalTestBindings": {"bindings": binding_count, "distinctOriginalIds": len(bound),
            "unmappedOriginalIds": sorted(set(original) - bound),
            "scope": "Mapping inventory only; consult source-pinned CI receipts for actual execution."},
        "clusters": {group: dict(spec, ids=spec["ids"].split(),
            statusCounts=dict(Counter(checkpoints[i]["status"] for i in spec["ids"].split())))
            for group, spec in clusters.items()},
        "checkpoints": rows,
    }


def render(root=ROOT):
    """Return the canonical inventory for the current working tree."""
    return json.dumps(build(root), ensure_ascii=False, indent=2, sort_keys=True) + "\n"


def check_report(root=ROOT):
    rendered = render(root)
    require(read(root, REPORT).decode() == rendered, "FIX_AUDIT_STALE")
    return json.loads(rendered)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--print", action="store_true")
    mode.add_argument("--check", action="store_true")
    args = parser.parse_args()
    if args.print:
        sys.stdout.write(render())
    else:
        summary = check_report()
        print("FIX_AUDIT_CONSISTENT", summary["engineeringCounts"], summary["operationalCounts"])


if __name__ == "__main__":
    main()
