#!/usr/bin/env python3
"""Run the scoped local engineering checks. Output is an unsigned observation."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from lib.first_client_engineering import (SCOPE, NATIVE, MANDATORY, digest, read_scope,
    required_checks, source_fingerprint, native_windows_observation, evaluate_report)


def run_command(command, env, timeout=300):
    with tempfile.TemporaryFile() as output:
        try:
            p = subprocess.run(command, cwd=ROOT, env=env, stdout=output,
                               stderr=subprocess.STDOUT, timeout=timeout)
            code = p.returncode
        except subprocess.TimeoutExpired:
            code = 124
        except OSError:
            code = 127
        output.seek(0)
        data = output.read()
    return code, data


def run_check(check, scope, env):
    kind, name = check.split(":", 1)
    if kind == "node":
        command = ["node", "--test", "--test-reporter=tap", "--test-concurrency=1", name]
    else:
        command = ["python3", "-m", "unittest", "discover", "-s", "tests/python", "-p", name, "-v"]
    code, raw = run_command(command, env)
    text = raw.decode("utf-8", "replace")
    if kind == "node":
        def count(key):
            values = re.findall(r"^# " + key + r" (\d+)\s*$", text, re.M)
            return int(values[0]) if len(values) == 1 else -1
        tests, skipped, todo = count("tests"), count("skipped"), count("todo")
        complete = (tests > 0 and count("pass") == tests and count("fail") == 0
                    and count("cancelled") == 0 and skipped == 0 and todo == 0)
    else:
        match = re.search(r"^Ran (\d+) tests? in ", text, re.M)
        tests = int(match.group(1)) if match else 0
        skipped = sum(map(int, re.findall(r"skipped=(\d+)", text)))
        todo = sum(map(int, re.findall(r"expected failures=(\d+)", text)))
        complete = tests > 0 and skipped == 0 and todo == 0 and bool(re.search(r"^OK\s*$", text, re.M))
    names = {w["name"] for w in scope["witnesses"].values() if w["check"] == check}
    witnessed = sorted(n for n in names if (
        re.search(r"^ok \d+ - " + re.escape(n) + r"\s*$", text, re.M) if kind == "node"
        else re.search(r"^" + re.escape(n) + r" \([^\n]+\) \.\.\. ok\s*$", text, re.M)))
    return {"status": "PASS" if code == 0 and complete else "INCOMPLETE",
            "exit": code, "tests": max(0, tests), "skipped": max(0, skipped),
            "todo": max(0, todo), "outputSha256": digest(raw), "witnesses": witnessed}


def mandatory(env):
    code, raw = run_command(["node", "scripts/product-gate-inputs.mjs"], env)
    try:
        inputs = json.loads(raw)
        if code != 0:
            raise ValueError()
        with tempfile.TemporaryDirectory(prefix="qa-engineering-gates-") as temp:
            out = str(Path(temp) / "gates")
            code, raw = run_command(["node", "scripts/verify-product-gates.mjs",
                                    inputs["manifestSha"], inputs["sourceSha"], out], env, 1800)
            receipt = Path(out) / "receipt.json"
            if code or not receipt.is_file():
                raise ValueError()
            data = json.loads(receipt.read_text())
            tests = sum(len(r["names"]) for r in data["reports"])
            if not tests or b"Local gate decision GO." not in raw:
                raise ValueError()
            return {"status": "PASS", "exit": 0, "tests": tests, "skipped": 0, "todo": 0,
                    "outputSha256": digest(receipt.read_bytes()),
                    "witnesses": ["Local gate decision GO. Release authorization remains separate."]}
    except (ValueError, KeyError, OSError):
        return {"status": "INCOMPLETE", "exit": code, "tests": 0, "skipped": 0, "todo": 0,
                "outputSha256": digest(raw), "witnesses": []}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", help="New absolute file outside the repository")
    parser.add_argument("--diagnostic", action="store_true",
                        help="Allow browser overrides, never eligible for PREPARED")
    args = parser.parse_args()
    destination = Path(args.output) if args.output else None
    if destination and (not destination.is_absolute() or ROOT in destination.resolve().parents):
        parser.error("output must be an absolute path outside the repository")
    scope = read_scope(ROOT)
    before = source_fingerprint(ROOT)
    env = {**os.environ, "PYTHONDONTWRITEBYTECODE": "1"}
    env.pop("NODE_TEST_CONTEXT", None)
    overrides = ("QA_EH_CHROMIUM", "CHROMIUM_EXECUTABLE_PATH",
                 "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "PLAYWRIGHT_BROWSERS_PATH")
    diagnostic = args.diagnostic or any(env.get(k) for k in overrides)
    checks = sorted(required_checks(scope) - {NATIVE, MANDATORY})
    results = {}
    with ThreadPoolExecutor(max_workers=2) as pool:
        for index, (check, result) in enumerate(zip(checks, pool.map(
                lambda c: run_check(c, scope, env), checks)), 1):
            results[check] = result
            if index % 20 == 0:
                print(f"Engineering checks {index}/{len(checks)}", file=sys.stderr, flush=True)
    results[NATIVE] = native_windows_observation(ROOT) or {
        "status": "INCOMPLETE", "exit": 1, "tests": 0, "skipped": 0, "todo": 0,
        "outputSha256": digest(b"NO_NATIVE_OBSERVATION"), "witnesses": []}
    results[MANDATORY] = mandatory(env)
    report = {"schema": 1, "sourceFingerprint": before, "scopeSha256": digest((ROOT / SCOPE).read_bytes()),
              "environment": "diagnostic" if diagnostic else "pinned", "checks": results}
    if source_fingerprint(ROOT) != before:
        report["environment"] = "source-changed"
    rendered = json.dumps(report, indent=2, ensure_ascii=False) + "\n"
    if destination:
        fd = os.open(destination, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
        with os.fdopen(fd, "w") as stream:
            stream.write(rendered)
    else:
        print(rendered, end="")
    status = evaluate_report(ROOT, scope, report)["status"]
    print("ENGINEERING_" + status, file=sys.stderr)
    return 0 if status == "PREPARED" else 2


if __name__ == "__main__":
    sys.exit(main())
