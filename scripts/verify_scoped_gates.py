#!/usr/bin/env python3
"""Run named supplemental gates and reject skipped or incomplete TAP."""
import hashlib
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from scripts.independent_product_audit import SUITE, verify_tap
from lib.executed_test_evidence import audit_supplemental_bindings


def sha(data):
    return hashlib.sha256(data).hexdigest()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--allow-dirty", action="store_true", help="Local development only")
    args = parser.parse_args()
    clean = not subprocess.check_output(["git", "status", "--porcelain"], cwd=ROOT, text=True).strip()
    if not clean and not args.allow_dirty:
        raise ValueError("SCOPED_WORKTREE_DIRTY")
    raw = (ROOT / "config/product-scoped-gates.json").read_bytes()
    manifest = json.loads(raw)
    if manifest.get("version") != 1 or not manifest.get("suites"):
        raise ValueError("SCOPED_MANIFEST_INVALID")
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
    env = dict(os.environ)
    env.pop("NODE_TEST_CONTEXT", None)
    reports = []
    seen = set()
    for suite in manifest["suites"]:
        name = suite["file"]
        if not SUITE.fullmatch(name) or ".." in name.split("/") or name in seen:
            raise ValueError("SCOPED_SUITE_PATH")
        seen.add(name)
        result = subprocess.run(["node", "--test", "--test-reporter=tap", "--test-concurrency=1", name],
                                cwd=ROOT, env=env, capture_output=True, timeout=600, check=False)
        if result.returncode or max(len(result.stdout), len(result.stderr)) > 32 * 1024 * 1024:
            print(result.stdout[-12000:].decode("utf-8", errors="replace"), file=sys.stderr)
            print(result.stderr[-12000:].decode("utf-8", errors="replace"), file=sys.stderr)
            raise ValueError("SCOPED_SUITE_FAILED " + name)
        try:
            names = verify_tap(result.stdout.decode("utf-8"), suite["requiredNames"])
        except ValueError as error:
            raise ValueError("SCOPED_SUITE_TAP " + name + " " + str(error)) from error
        reports.append({"file": name, "names": names, "sourceSha256": sha((ROOT / name).read_bytes()),
                        "tapSha256": sha(result.stdout), "stderrSha256": sha(result.stderr)})
        print("SCOPED_SUITE", name, len(names), flush=True)
    bindings = audit_supplemental_bindings(ROOT, manifest, reports)
    bindings["mappingSha256"] = sha((ROOT / "config/product-supplemental-test-evidence.json").read_bytes())
    receipt = {"version": 1, "commit": commit, "worktreeClean": clean,
               "manifestSha256": sha(raw), "reports": reports, "supplementalBindings": bindings}
    print("SCOPED_REPORT", json.dumps(receipt, sort_keys=True), flush=True)
    print("SCOPED_RECEIPT", sha(json.dumps(receipt, sort_keys=True).encode()),
          "suites", len(reports), "tests", sum(len(r["names"]) for r in reports), flush=True)


if __name__ == "__main__":
    main()
