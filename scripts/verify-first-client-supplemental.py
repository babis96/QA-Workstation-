#!/usr/bin/env python3
"""Verify local witnesses for QA-0523 and QA-0524 without granting certification."""
import base64
import concurrent.futures
import hashlib
import json
import os
from pathlib import Path
import re
import shlex
import subprocess
import sys

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parents[1]
BASE = "47632352de6bd47d3893d56815d75bd05cebb5b5"
ALLOWED = {".github/workflows/first-client-supplemental.yml",
           "scripts/verify-first-client-supplemental.py",
           "config/first-client-supplemental-observation.json"}

def git(*args):
    return subprocess.check_output(["git", "-C", str(ROOT), *args], text=True).strip()

def sha(raw):
    return hashlib.sha256(raw).hexdigest()

def run(path):
    env = {**os.environ, "PYTHONDONTWRITEBYTECODE": "1"}
    env.pop("NODE_TEST_CONTEXT", None)
    try:
        p = subprocess.run(["node", "--test", "--test-reporter=tap", "--test-concurrency=1", path],
                           cwd=ROOT, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=300)
        raw, code = p.stdout, p.returncode
    except subprocess.TimeoutExpired as e:
        raw, code = e.stdout or b"", 124
    output = raw.decode("utf-8", "replace")
    def count(key):
        values = re.findall(r"^# " + key + r" (\d+)\s*$", output, re.M)
        return int(values[0]) if len(values) == 1 else -1
    n = count("tests")
    names = {name for name in re.findall(r"^\s*ok \d+ - (.+?)\s*$", output, re.M)
             if not re.search(r" # (?:SKIP|TODO)", name, re.I)}
    ok = code == 0 and n > 0 and count("pass") == n and all(
        count(k) == 0 for k in ("fail", "skipped", "todo", "cancelled"))
    return {"status": "PASS" if ok else "INCOMPLETE", "exit": code,
            "tests": max(0, n), "outputSha256": sha(raw), "names": names}

def main():
    subprocess.run(["git", "-C", str(ROOT), "merge-base", "--is-ancestor", BASE, "HEAD"], check=True)
    changed = set(filter(None, git("diff", "--name-only", BASE, "HEAD").splitlines()))
    if not changed <= ALLOWED or git("status", "--porcelain", "--untracked-files=no"):
        raise ValueError("BASELINE_CHANGED")
    packages, paths = {}, set()
    for ident in ("QA-0523", "QA-0524"):
        file = ROOT / (".backlog/evidence/" + ident + "-candidate.json")
        raw = file.read_bytes()
        candidate = json.loads(raw)
        if candidate["package_id"] != ident or candidate["status"] != "CANDIDATE_EVIDENCE_READY":
            raise ValueError("CANDIDATE_INVALID")
        evidence = [(r["id"], e["path"], e["namedCheck"])
                    for r in candidate["coverage"] for e in r.get("evidence", [])]
        files = {path for _, path, _ in evidence}
        for v in candidate["verification"]:
            files.update(arg for arg in shlex.split(v["command"])
                         if arg.startswith("tests/") and arg.endswith((".mjs", ".cjs", ".js")))
        for file in files:
            if not re.fullmatch(r"tests/[A-Za-z0-9_./-]+\.(mjs|cjs|js)", file) or ".." in file.split("/") or not (ROOT / file).is_file():
                raise ValueError("TEST_PATH_INVALID")
        paths.update(files)
        packages[ident] = (evidence, files, sha(raw))
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        results = dict(pool.map(lambda p: (p, run(p)), sorted(paths)))
    report = {"schema": 1, "baseCommit": BASE, "testedCommit": git("rev-parse", "HEAD"),
              "scope": "Local synthetic witnesses only. Independent review and external evidence remain separate.",
              "independentlyCertified": False, "releaseAuthorized": False, "packages": {}}
    success = True
    for ident, (evidence, files, candidate_sha) in packages.items():
        missing = [{"id": i, "path": p, "name": n} for i, p, n in evidence
                   if results[p]["status"] != "PASS" or n not in results[p]["names"]]
        incomplete = sorted(p for p in files if results[p]["status"] != "PASS")
        ok = not missing and not incomplete
        success = success and ok
        report["packages"][ident] = {
            "status": "LOCAL_WITNESSES_PASS" if ok else "INCOMPLETE",
            "candidateSha256": candidate_sha, "coverageRows": len({i for i, _, _ in evidence}),
            "namedEvidence": len(evidence), "observedNamedEvidence": len(evidence) - len(missing),
            "missing": missing, "incomplete": incomplete,
            "checks": {p: {k: v for k, v in results[p].items() if k != "names"} for p in sorted(files)}}
    data = json.dumps(report, sort_keys=True, separators=(",", ":")).encode()
    print("SUPPLEMENTAL_REPORT_BASE64 " + base64.b64encode(data).decode())
    for ident, item in report["packages"].items():
        print("SUPPLEMENTAL " + ident + " " + item["status"] +
              " named=" + str(item["observedNamedEvidence"]) + "/" + str(item["namedEvidence"]))
    return 0 if success else 2

if __name__ == "__main__":
    sys.exit(main())
