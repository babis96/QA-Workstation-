#!/usr/bin/env python3
"""Check that scoped local claims still match the independently tested tree."""
import argparse
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from lib.output_ci_proof import CHECKPOINT as OUTPUT_CHECKPOINT, WITNESSES, validate_output_proof
IDS = {"FIX-003-05", "FIX-003-06", "FIX-003-07", "FIX-003-09"}
SCOPED_IDS = {"FIX-003-01", "FIX-003-08"}
EXTENDED_IDS = {"FIX-002-04", "FIX-005-02", "FIX-007-29"}
EXTENDED_TESTS = {
    "FIX-002-04": {
        ("tests/client-artifact-private-values.test.mjs", "private header objects and pairs reject distinct markers at any depth"),
        ("tests/client-artifact-private-values.test.mjs", "browser cookies and storage state cannot be exported as ordinary JSON"),
        ("tests/client-artifact-private-values.test.mjs", "nested personal fields and encoded URL parameters reject private markers"),
        ("tests/client-artifact-private-values.test.mjs", "raw text and nested JSON reject independent privacy canaries"),
        ("tests/client-artifact-private-values.test.mjs", "unknown client summary fields are rejected before private export"),
        ("tests/qbe-client-summary-fields.test.mjs", "client archives reject unknown fields at every supported nesting level"),
        ("tests/qa-pdf-privacy-structure.test.mjs", "PDF visible text rejects encoded and unknown URL parameters"),
        ("tests/qbe-ecja-safety-cases.test.mjs", "ECJA-T119 Secrets are absent from structured logs and exports"),
    },
    "FIX-005-02": {
        ("tests/qbe-environment-boundary.test.mjs", "environment_boundary keeps runner and approval namespaces distinct"),
        ("tests/qbe-environment-boundary.test.mjs", "environment matrix denies external and cross-runner execution by default"),
        ("tests/qbe-environment-boundary.test.mjs", "fixture admission accepts numeric loopback only"),
        ("tests/qbe-environment-boundary.test.mjs", "staging and production cannot obtain fixture request admission"),
        ("tests/fixture-resource-grants.test.mjs", "exact resource grants bind purpose, method, origin, attempts and durable scope"),
    },
    "FIX-007-29": {
        ("tests/fixture-live-progress.test.mjs", "live progress persists and stop revokes only the scoped execution"),
        ("tests/fixture-live-progress.test.mjs", "actual fixture execution reports successful and unavailable browser steps"),
        ("tests/fixture-live-progress.test.mjs", "live CLI run and watch restore the same persisted progress without new traffic"),
        ("tests/fixture-live-progress.test.mjs", "a confirmed product failure is recorded in live progress"),
        ("tests/qbe-live-screen.test.cjs", "live screen separates failures and skipped steps and clears stale data"),
        ("tests/qbe-live-screen.test.cjs", "late polling cannot overwrite a newer stop result"),
    },
}
EXTENDED_SOURCES = {
    "FIX-002-04": {"lib/client-artifact-privacy.mjs", "lib/client-summary-fields.mjs",
                   "lib/legacy-private-output.mjs", "lib/phase-privacy.mjs",
                   "lib/client-pdf-structure.mjs", "dashboard/privacy-guard.mjs",
                   "dashboard/report-evidence.mjs"},
    "FIX-005-02": {"lib/qa-environment-boundary.mjs", "lib/fixture-resource-grants.mjs",
                   "lib/qbe-execution-gateway.mjs"},
    "FIX-007-29": {"lib/qbe-live-progress.cjs", "lib/fixture-live-server.mjs",
                   "lib/fixture-live-restart.mjs", "scripts/phase-eh-live.mjs",
                   "ui/fixture-live.js", "ui/fixture-live.html", "tests/helpers/fixture-live-restart-check.mjs"},
}
HEX = re.compile(r"[a-f0-9]{64}")
SHA = re.compile(r"[a-f0-9]{40}")
PATH = re.compile(r"[A-Za-z0-9_./-]+")


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def git(root, *args, optional=False):
    result = subprocess.run(["git", *args], cwd=root, capture_output=True, check=False)
    if result.returncode:
        if optional:
            return None
        raise ValueError("GIT_SOURCE_UNAVAILABLE " + args[0])
    return result.stdout


def require_extended_coverage(key, proof, files):
    observed = {(test["path"], test["name"]) for test in proof["tests"]}
    require(EXTENDED_TESTS[key] <= observed and EXTENDED_SOURCES[key] <= set(files),
            "PROOF_EXTENDED_COVERAGE " + key)


def validate(root, document, manifest_bytes, evidence, require_commit=False):
    require(document.get("version") == 1, "PROOF_VERSION")
    ci = document["ci"]
    require(SHA.fullmatch(ci.get("sourceCommit", "")) and SHA.fullmatch(ci.get("sourceTree", "")) and
            HEX.fullmatch(ci.get("independentReceipt", "")) and HEX.fullmatch(ci.get("primaryReceipt", "")) and
            int(ci["independentReceipt"], 16) > 0 and int(ci["primaryReceipt"], 16) > 0 and
            ci["independentReceipt"] != ci["primaryReceipt"] and ci.get("manifestSha256") == sha(manifest_bytes) and type(ci.get("runId")) is int and
            ci["runId"] > 0, "PROOF_CI_IDENTITY")
    commit_tree = git(root, "rev-parse", "--verify", ci["sourceCommit"] + "^{tree}", optional=True)
    if require_commit or commit_tree is not None:
        require(commit_tree is not None and commit_tree.decode().strip() == ci["sourceTree"], "PROOF_COMMIT_TREE")
        require(git(root, "merge-base", "--is-ancestor", ci["sourceCommit"], "HEAD", optional=True) is not None,
                "PROOF_COMMIT_ANCESTRY")
    require(git(root, "cat-file", "-t", ci["sourceTree"]).strip() == b"tree", "PROOF_TREE_TYPE")
    files = document["sourceFiles"]
    require(isinstance(files, dict) and files, "PROOF_FILES")
    pending = document.get("pendingRetest")
    changes = pending.get("sourceChanges", {}) if pending else {}
    if pending:
        require(isinstance(changes, dict) and changes and
                isinstance(pending.get("evidence"), str) and
                re.fullmatch(r"certifications/PRODUCT-INCREMENT-\d{3}\.md", pending["evidence"]) and
                (root / pending["evidence"]).is_file(), "PROOF_RETEST_INVALID")
        require(set(changes) <= set(files), "PROOF_RETEST_FILES")
    observed_changes = set()
    for name, digest in files.items():
        require(isinstance(name, str) and PATH.fullmatch(name) and
                all(part not in ("", ".", "..") for part in name.split("/")) and
                HEX.fullmatch(digest), "PROOF_FILE_PATH")
        file = root / name
        require(file.is_file() and not file.is_symlink() and file.resolve().is_relative_to(root.resolve()),
                "PROOF_FILE_MISSING " + name)
        previous = git(root, "show", ci["sourceTree"] + ":" + name)
        actual = sha(file.read_bytes())
        require(sha(previous) == digest, "PROOF_SOURCE_CHANGED " + name)
        if actual != digest:
            require(pending and changes.get(name) == actual, "PROOF_SOURCE_CHANGED " + name)
            observed_changes.add(name)
    require(observed_changes == set(changes), "PROOF_RETEST_FILES")
    proofs = document["proofs"]
    require(isinstance(proofs, dict) and set(proofs) in
            (IDS, IDS | SCOPED_IDS, IDS | SCOPED_IDS | EXTENDED_IDS), "PROOF_CHECKPOINT_SET")
    manifest = json.loads(manifest_bytes)
    suites = {suite["file"]: set(suite["requiredNames"]) for suite in manifest["suites"]}
    if SCOPED_IDS <= set(proofs):
        primary, independent = ci.get("scopedPrimaryReceipt", ""), ci.get("scopedIndependentReceipt", "")
        require(HEX.fullmatch(primary) and HEX.fullmatch(independent) and int(primary, 16) > 0 and
                int(independent, 16) > 0 and primary != independent, "PROOF_SCOPED_RECEIPTS")
        scoped_bytes = git(root, "show", ci["sourceTree"] + ":config/product-scoped-gates.json")
        require(ci.get("scopedManifestSha256") == sha(scoped_bytes), "PROOF_SCOPED_MANIFEST")
        scoped = json.loads(scoped_bytes)
        current = json.loads((root / "config/product-scoped-gates.json").read_bytes())
        current_suites = {s["file"]: set(s["requiredNames"]) for s in current["suites"]}
        for suite in scoped["suites"]:
            path, names = suite["file"], set(suite["requiredNames"])
            require(path in current_suites and names <= current_suites[path], "PROOF_SCOPED_GATE_REMOVED")
            suites.setdefault(path, set()).update(names)
    for key, proof in proofs.items():
        require(isinstance(proof.get("evidence"), str) and
                re.fullmatch(r"certifications/PRODUCT-INCREMENT-\d{3}\.md", proof["evidence"]) and
                (root / proof["evidence"]).is_file(), "PROOF_REGISTER " + key)
        if pending:
            require(key not in evidence["verified"] and
                    evidence["partial"].get(key, {}).get("evidence") == pending["evidence"],
                    "PROOF_RETEST_REGISTER " + key)
        else:
            require(evidence["verified"].get(key) == proof["evidence"], "PROOF_REGISTER " + key)
        require(isinstance(proof["tests"], list) and proof["tests"] and
                isinstance(proof["scope"], str) and proof["scope"].strip(), "PROOF_SCOPE " + key)
        for test in proof["tests"]:
            require(test["path"] in files and test["name"] in suites.get(test["path"], set()) and
                    test["name"] in (root / test["path"]).read_text(),
                    "PROOF_TEST_NOT_MANDATORY " + key)
        if key in EXTENDED_IDS:
            require_extended_coverage(key, proof, files)
    output_proof = document.get("outputProof")
    if output_proof is not None:
        if pending:
            require(OUTPUT_CHECKPOINT not in evidence["verified"] and
                    evidence["partial"].get(OUTPUT_CHECKPOINT, {}).get("evidence") == pending["evidence"],
                    "OUTPUT_PROOF_RETEST_REGISTER")
            # Validate the historical receipt against its original tree. It cannot
            # certify the changed tree while the checkpoint is marked partial.
            historical_evidence = {"verified": {OUTPUT_CHECKPOINT: output_proof.get("evidence")}}
        else:
            historical_evidence = evidence
        review_bytes = git(root, "show", ci["sourceTree"] + ":config/legacy-output-review.json")
        witness_bytes = git(root, "show", ci["sourceTree"] + ":" + WITNESSES)
        validate_output_proof(output_proof, ci, files, review_bytes, historical_evidence, witness_bytes)
        require((root / output_proof["evidence"]).is_file(), "OUTPUT_PROOF_EVIDENCE_MISSING")
    else:
        require(OUTPUT_CHECKPOINT not in evidence["verified"], "OUTPUT_PROOF_MISSING")
    return {"checkpoints": 0 if pending else len(proofs) + int(output_proof is not None), "pendingRetest": len(proofs) + int(output_proof is not None) if pending else 0,
            "sourceFiles": len(files), "commitVerified": commit_tree is not None}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--require-commit", action="store_true")
    args = parser.parse_args()
    read = lambda name: json.loads((ROOT / name).read_text())
    result = validate(ROOT, read("config/product-scoped-ci-proofs.json"),
                      (ROOT / "config/product-mandatory-gates.json").read_bytes(),
                      read("config/product-checkpoint-evidence.json"), args.require_commit)
    print("SCOPED_CI_PROOFS " + json.dumps(result, sort_keys=True))


if __name__ == "__main__":
    main()
