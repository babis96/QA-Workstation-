#!/usr/bin/env python3
"""Independent CI runner for the pinned local product gates."""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from scripts import independent_product_audit as audit
from lib.independent_product_sources import source_anchor as independent_source_anchor, verify_source_rows

MANIFEST_SHA = "5a447511f3de0fb1a427eda8fc7d940769c6bd6e2c66ffd40674e50404538584"
HEX40 = re.compile(r"[a-f0-9]{40}\Z")
HEX64 = re.compile(r"[a-f0-9]{64}\Z")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


def source_anchor():
    return independent_source_anchor(ROOT)


def private_output(path):
    fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    return os.fdopen(fd, "wb")


def check_identity(commit, parent, tree):
    require(all(isinstance(x, str) and HEX40.fullmatch(x) for x in (commit, parent, tree)), "GIT_EXPECTATIONS")
    actual = git("rev-list", "--parents", "-n", "1", "HEAD").decode().strip().split()
    require(actual == [commit, parent], "GIT_COMMIT_OR_PARENT")
    require(git("rev-parse", "HEAD^{tree}").decode().strip() == tree, "GIT_TREE")
    require(not git("diff", "--name-only", "HEAD", "--").strip(), "GIT_WORKTREE_CHANGED")


def run_independent(args):
    require(HEX64.fullmatch(args.source or "") and HEX64.fullmatch(args.manifest or "") and
            HEX64.fullmatch(args.receipt or ""), "HASH_EXPECTATIONS")
    require(args.manifest == MANIFEST_SHA == audit.PINNED_MANIFEST_SHA, "MANIFEST_NOT_PINNED")
    check_identity(args.commit, args.parent, args.tree)
    audit.audit_manifest_pin()
    raw = (ROOT / "config/product-mandatory-gates.json").read_bytes()
    require(sha(raw) == MANIFEST_SHA, "MANIFEST_DIGEST")
    manifest = json.loads(raw)
    require(manifest["version"] == 1 and manifest["suites"], "MANIFEST_INVALID")
    suites = manifest["suites"]
    require(len({s["file"] for s in suites}) == len(suites), "DUPLICATE_SUITE")
    require(source_anchor() == args.source, "SOURCE_ANCHOR")
    env = dict(os.environ)
    env.pop("NODE_TEST_CONTEXT", None)
    env["PYTHONDONTWRITEBYTECODE"] = "1"
    with tempfile.TemporaryDirectory(prefix="qa-independent-", dir=os.environ.get("RUNNER_TEMP")) as tmp:
        directory = Path(tmp)
        reports = []
        for index, suite in enumerate(suites):
            file = suite["file"]
            require(audit.SUITE.fullmatch(file) and ".." not in file.split("/") and (ROOT / file).is_file(),
                    "SUITE_PATH")
            tap_file = directory / (str(index) + ".tap")
            err_file = directory / (str(index) + ".stderr")
            with private_output(tap_file) as out, private_output(err_file) as err:
                result = subprocess.run(
                    ["node", "--test", "--test-reporter=tap", "--test-concurrency=1", file],
                    cwd=ROOT, env=env, stdout=out, stderr=err, timeout=1800, check=False)
            require(result.returncode == 0, "SUITE_FAILED " + file)
            require(tap_file.stat().st_size <= 32 * 1024 * 1024 and
                    err_file.stat().st_size <= 32 * 1024 * 1024, "SUITE_OUTPUT_LIMIT")
            tap, stderr = tap_file.read_bytes(), err_file.read_bytes()
            names = audit.verify_tap(tap.decode("utf-8"), suite["requiredNames"])
            reports.append({"file": file, "names": names, "tapSha256": sha(tap), "stderrSha256": sha(stderr)})
            print("INDEPENDENT_SUITE", file, len(names), flush=True)
        receipt = {"version": 1, "scope": manifest["scope"], "manifestSha": MANIFEST_SHA,
                   "sourceSha": args.source, "reports": reports}
        body = json.dumps(receipt, ensure_ascii=False, indent=2).encode("utf-8")
        with private_output(directory / "receipt.json") as out:
            out.write(body)
        result = audit.audit_gates(directory, args.source, MANIFEST_SHA, sha(body))
        require(source_anchor() == args.source, "SOURCE_CHANGED_DURING_RUN")
        check_identity(args.commit, args.parent, args.tree)
        print("INDEPENDENT_CI_PASS " + json.dumps({
            "commit": args.commit, "parent": args.parent, "tree": args.tree,
            "source": args.source, "manifest": MANIFEST_SHA,
            "primaryReceipt": args.receipt, "independentReceipt": sha(body),
            "suites": result["suites"], "namedTests": result["namedTests"],
            "orders": len(result["orders"]), "executedBindings": result["executedBindings"]
        }, sort_keys=True), flush=True)


def main():
    parser = argparse.ArgumentParser()
    for key in ("commit", "parent", "tree", "source", "manifest", "receipt"):
        parser.add_argument("--" + key, required=True)
    run_independent(parser.parse_args())


if __name__ == "__main__":
    main()
