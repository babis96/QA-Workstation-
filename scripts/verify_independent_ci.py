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

MANIFEST_SHA = "5a447511f3de0fb1a427eda8fc7d940769c6bd6e2c66ffd40674e50404538584"
EXCLUDED = {".git", "node_modules", "artifacts", "test-results", "playwright-report", "__pycache__"}
SOURCE = re.compile(r"\.(?:mjs|cjs|js|ts|tsx|json|css|html|py|sh|php|htaccess|png|lock)$")
HEX40 = re.compile(r"[a-f0-9]{40}\Z")
HEX64 = re.compile(r"[a-f0-9]{64}\Z")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


def verify_source_rows(rows, root, tracked):
    require(isinstance(rows, list) and rows, "SOURCE_ROWS")
    supplied = {}
    for row in rows:
        require(isinstance(row, dict) and set(row) == {"path", "sha256"}, "SOURCE_ROW")
        name, digest = row["path"], row["sha256"]
        require(isinstance(name, str) and name and "\\" not in name and not name.startswith("/") and
                all(part not in {"", ".", ".."} for part in name.split("/")) and name not in supplied and
                isinstance(digest, str) and HEX64.fullmatch(digest), "SOURCE_PATH")
        supplied[name] = digest
    actual = {}
    for current, dirs, names in os.walk(root, followlinks=False):
        directory = Path(current)
        dirs[:] = [d for d in dirs if d not in EXCLUDED and not d.startswith(".qa-")]
        for name in dirs + names:
            if name in EXCLUDED or name.startswith(".qa-"):
                continue
            require(not (directory / name).is_symlink(), "SOURCE_SYMLINK")
        for name in names:
            if name in EXCLUDED or name.startswith(".qa-") or not SOURCE.search(name):
                continue
            file = directory / name
            require(file.is_file(), "SOURCE_NOT_FILE")
            rel = file.relative_to(root).as_posix()
            require(rel in tracked, "UNTRACKED_SOURCE " + rel)
            actual[rel] = sha(file.read_bytes())
    require(actual == supplied, "SOURCE_SET_OR_DIGEST_CHANGED")
    # Keep the JS traversal order after independently checking every path and byte.
    return sha(json.dumps(rows, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))


def source_anchor():
    code = ("import {sourceManifest} from './lib/phase-eh-gates.mjs';"
            "process.stdout.write(JSON.stringify(sourceManifest(process.cwd())))")
    rows = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", code], cwd=ROOT, timeout=60))
    tracked = set(git("ls-files", "-z").decode("utf-8").split("\0"))
    return verify_source_rows(rows, ROOT, tracked)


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
            with tap_file.open("xb") as out, err_file.open("xb") as err:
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
        (directory / "receipt.json").write_bytes(body)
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
