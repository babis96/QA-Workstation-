"""Validate the independently rerun historical output review for FIX-007-04."""
import hashlib
import json
import re
from collections import Counter

CHECKPOINT = "FIX-007-04"
REVIEW = "config/legacy-output-review.json"
WITNESSES = "config/legacy-output-witnesses.json"
AUDITOR_FILES = {
    REVIEW, "scripts/audit-output-execution.mjs", "scripts/audit-legacy-output-review.mjs",
    "scripts/audit_legacy_output_review.py", "lib/output-execution-coverage.cjs",
    "tests/helpers/run-legacy-fixture.mjs", "tests/output-execution-coverage.test.cjs",
    WITNESSES, "tests/helpers/output-entry-witness.cjs", "lib/output_ci_proof.py",
    "scripts/audit_scoped_ci_proofs.py", "tests/python/test_output_ci_proof.py",
}


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def report_hash(report):
    # The Node auditor hashes JSON.stringify(report), with insertion order retained.
    data = json.dumps(report, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode()
    return hashlib.sha256(data).hexdigest()


def validate_output_proof(proof, ci, source_files, review_bytes, evidence, witness_bytes):
    require(isinstance(proof, dict) and set(proof) == {
        "checkpoint", "evidence", "primaryReceipt", "independentReceipt", "report"
    }, "OUTPUT_PROOF_SHAPE")
    require(proof["checkpoint"] == CHECKPOINT and
            evidence["verified"].get(CHECKPOINT) == proof["evidence"] and
            isinstance(proof["evidence"], str) and
            re.fullmatch(r"certifications/PRODUCT-INCREMENT-\d{3}\.md", proof["evidence"]),
            "OUTPUT_PROOF_REGISTER")
    require(type(ci.get("runId")) is int and ci["runId"] > 0, "OUTPUT_PROOF_RUN")
    review = json.loads(review_bytes)
    routes, additional = review["routes"], review["additional"]
    require([r["id"] for r in routes] == [f"OUT-{i:03d}" for i in range(1, 61)] and
            [r["id"] for r in additional] == [f"EXP-{i:03d}" for i in range(1, 23)],
            "OUTPUT_PROOF_REVIEW_IDS")
    rows = routes + additional
    paths = AUDITOR_FILES | {r["path"] for r in rows} | {r["test"]["path"] for r in rows} | {
        r["path"] for r in review["support"]}
    require(paths <= set(source_files), "OUTPUT_PROOF_SOURCE_COVERAGE")
    witnesses = json.loads(witness_bytes)
    require(set(witnesses) == {r["id"] for r in rows}, "OUTPUT_PROOF_WITNESS_SET")
    for witness in witnesses.values():
        require(isinstance(witness, dict) and (
            witness == {"kind": "entry"} or
            (set(witness) == {"kind", "name"} and witness["kind"] == "function" and
             isinstance(witness["name"], str) and re.fullmatch(r"[A-Za-z_$][A-Za-z0-9_$]*", witness["name"]))),
            "OUTPUT_PROOF_WITNESS")
    report = proof["report"]
    require(isinstance(report, dict) and set(report) == {"version", "scope", "namedTests", "counts", "rows"} and
            report["version"] == 3 and
            report["scope"] == "named-test entrypoint and function execution only; no external output approval" and
            report["namedTests"] == len({(r["test"]["path"], r["test"]["name"]) for r in rows}) and
            isinstance(report["rows"], list) and len(report["rows"]) == len(rows),
            "OUTPUT_PROOF_REPORT")
    counts = Counter()
    for row, expected in zip(report["rows"], rows):
        require(isinstance(row, dict) and set(row) == {"id", "status"} and row["id"] == expected["id"] and
                row["status"] == ("entry-executed" if witnesses[expected["id"]]["kind"] == "entry" else "function-called"),
                "OUTPUT_PROOF_UNOBSERVED " + expected["id"])
        counts[row["status"]] += 1
    require(report["counts"] == {"entry-executed": counts["entry-executed"],
                                 "function-called": counts["function-called"], "unobserved": 0},
            "OUTPUT_PROOF_COUNTS")
    digest = report_hash(report)
    require(proof["primaryReceipt"] == digest and proof["independentReceipt"] == digest,
            "OUTPUT_PROOF_RECEIPT")
    return {"routes": len(routes), "additional": len(additional), "namedTests": report["namedTests"]}
