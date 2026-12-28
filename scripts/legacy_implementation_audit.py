#!/usr/bin/env python3
"""Check historical branch references and matching ancestor Git blobs."""
import hashlib
import json
import re
import subprocess
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = "config/product-legacy-implementation.json"
REGISTRY_SHA = "72d782d7cb69d2680a32fbe4562ed486443cf0b1d57b3fbafcc53eb073701711"
DESIGN_COMMIT = "c5e078d68b77eb71ce787d30d7f90130fdb43d4a"
DESIGN_PATH = "design/QA_BUSINESS_ENGINE_MASTER_DESIGN.md"
DESIGN_SHA = "a73f7bbb48535f9e3cdcd5d5e8bfe597c67c929ddf024f314b0d64f4c294300f"
SHA1 = re.compile(r"[a-f0-9]{40}\Z")
SHA256 = re.compile(r"[a-f0-9]{64}\Z")
BRANCH = re.compile(r"^\| (feat/tb-\d{3}[^ |]*) \| ([a-f0-9]{40}) \|$", re.M)
IDS = [f"TB-{n:03}" for n in range(36, 59)]


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def git_blob(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT, stderr=subprocess.PIPE)


def blob_at(commit, path):
    return git("show", commit + ":" + path)


def ancestor(commit):
    return subprocess.run(["git", "merge-base", "--is-ancestor", commit, "HEAD"],
                          cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0


def optional_branch_blob(commit, path):
    exists = subprocess.run(["git", "cat-file", "-e", commit + "^{commit}"],
                            cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return blob_at(commit, path) if exists.returncode == 0 else None


def verify_blob(data, record):
    require(git_blob(data) == record["blobSha"] and sha256(data) == record["sha256"],
            "LEGACY_BLOB_HASH_" + record["id"])


def verify_records(records, pins, read_anchor, is_ancestor, read_branch):
    require(isinstance(records, list) and [r.get("id") for r in records] == IDS,
            "LEGACY_RECORD_IDS")
    branch_objects = 0
    for row in records:
        ident = row["id"]
        branch, commit, path = row["branch"], row["commit"], row["path"]
        anchor = row["anchorCommit"]
        require(branch.startswith("feat/tb-" + ident[-3:] + "-") and pins.get(branch) == commit,
                "LEGACY_BRANCH_PIN_" + ident)
        require(all(SHA1.fullmatch(x) for x in (commit, anchor, row["blobSha"])) and
                SHA256.fullmatch(row["sha256"]) and row["evidenceLevel"] == "matching-ancestor-blob",
                "LEGACY_HASH_FORMAT_" + ident)
        require(isinstance(path, str) and re.fullmatch(r"[A-Za-z0-9._/-]+", path) and
                not PurePosixPath(path).is_absolute() and
                all(part not in ("", ".", "..") for part in path.split("/")),
                "LEGACY_PATH_" + ident)
        require(is_ancestor(anchor), "LEGACY_NOT_ANCESTOR_" + ident)
        verify_blob(read_anchor(anchor, path), row)
        original = read_branch(commit, path)
        if original is not None:
            verify_blob(original, row)
            branch_objects += 1
    return {"matchingAncestorBlobs": len(records), "branchObjectsAvailable": branch_objects}


def audit():
    raw = (ROOT / REGISTRY).read_bytes()
    require(sha256(raw) == REGISTRY_SHA, "LEGACY_REGISTRY_PIN")
    registry = json.loads(raw)
    require(registry["version"] == 1 and registry["designCommit"] == DESIGN_COMMIT and
            registry["designPath"] == DESIGN_PATH and registry["designSha256"] == DESIGN_SHA,
            "LEGACY_DESIGN_IDENTITY")
    design = blob_at(DESIGN_COMMIT, DESIGN_PATH)
    require(sha256(design) == DESIGN_SHA, "LEGACY_DESIGN_HASH")
    pins = dict(BRANCH.findall(design.decode("utf-8")))
    crosswalk = json.loads((ROOT / "config/product-legacy-crosswalk.json").read_bytes())
    original_ids = {r["id"] for r in crosswalk["legacyEntries"]
                    if r["namespace"] == "TB" and r["stream"] == "workstation"}
    require(set(IDS) <= original_ids, "LEGACY_CROSSWALK_IDS")
    return verify_records(registry["records"], pins, blob_at, ancestor, optional_branch_blob)


if __name__ == "__main__":
    print("INDEPENDENT_LEGACY_IMPLEMENTATION " + json.dumps(audit(), sort_keys=True))
