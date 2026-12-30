#!/usr/bin/env python3
"""Collect existing reviewer attestations after one explicit batch review confirmation.

Run as the trusted reviewer in a real terminal. The worker must not have access
to the reviewer private key. This tool cannot establish that a review occurred.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tempfile


def inside(root, name):
    path = (root / name).resolve(strict=True)
    if not path.is_relative_to(root) or not path.is_file():
        raise ValueError("File outside repository: " + name)
    return path


def private_file(path, root):
    path = path.resolve(strict=True)
    info = path.stat()
    if path.is_relative_to(root) or not stat.S_ISREG(info.st_mode):
        raise ValueError("Reviewer key must be a regular file outside the repository")
    if info.st_uid != os.getuid() or info.st_mode & 0o077:
        raise ValueError("Reviewer key must be owned by this user with mode 0600 or stricter")
    return path


def call(root, trust, *args):
    command = [sys.executable, str(root / ".backlog/backlog.py"),
               "--root", str(root)]
    if trust is not None:
        command.extend(["--trust", str(trust)])
    command.extend(args)
    p = subprocess.run(command, cwd=root, capture_output=True, text=True)
    if p.returncode and not (args and args[0] == "check" and p.returncode == 1):
        raise ValueError(p.stderr.strip() or p.stdout.strip() or "Backlog command failed")
    return json.loads(p.stdout)


def product_id(ident):
    return bool(re.fullmatch(r"(?:FIX-\d{3}-\d{2}|(?:QBE|APQA|UEA|RIE|ECJA)-\d{3})", ident))


def read_task(root, ident):
    if not product_id(ident):
        raise ValueError("Not a product checkpoint or requirement ID")
    return json.loads(inside(root, ".backlog/tasks/" + ident + ".json").read_text())


def snapshot(root, trust, ident, actor):
    task = read_task(root, ident)
    if (task["status"] != "awaiting_verification" or task["verification"] == "self"
            or task["worker"] == actor):
        raise ValueError(ident + ": not eligible for independent review")
    checks = call(root, trust, "check", ident)["checks"]
    if not checks or not all(c["pass"] for c in checks):
        raise ValueError(ident + ": acceptance check failed")
    paths = {".backlog/tasks/" + ident + ".json"}
    for acceptance in task["acceptance"]:
        spec = acceptance["check"]
        if "path" not in spec:
            continue
        paths.add(spec["path"])
        if spec["kind"] == "report_pass":
            data = json.loads(inside(root, spec["path"]).read_text())
            paths.update(a["path"] for a in data.get("artifacts", []))
            paths.update(r["log_path"] for r in data.get("runs", []))
    hashes = {p: hashlib.sha256(inside(root, p).read_bytes()).hexdigest()
              for p in sorted(paths)}
    return task, checks, hashes


def fingerprint(state):
    return json.dumps(state, sort_keys=True, ensure_ascii=False, separators=(",", ":"))


def write_bundle(output, bundle):
    output = output.expanduser().absolute()
    fd, temp = tempfile.mkstemp(prefix=".qa-review-", dir=output.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(bundle, f, ensure_ascii=False, indent=2)
            f.write("\n")
            f.flush()
            os.fsync(f.fileno())
        os.replace(temp, output)
    finally:
        if os.path.exists(temp):
            os.unlink(temp)


def checkpoint_ids(root):
    """Validate the complete checkpoint inventory before evaluating it."""
    manifest = json.loads(inside(root, "config/product-checkpoints.json").read_text())
    ids = [row["id"] for row in manifest["checkpoints"]]
    if (len(ids) != 92 or len(set(ids)) != 92 or
            any(not re.fullmatch(r"FIX-\d{3}-\d{2}", ident) for ident in ids)):
        raise ValueError("The complete set of 92 checkpoints is required")
    present = {p.stem for p in (root / ".backlog/tasks").glob("FIX-*.json")}
    if present != set(ids):
        raise ValueError("Checkpoint files differ from the product manifest")
    return ids


def checkpoint_readiness(root, trust=None):
    """Inspect current evidence without a key, a terminal or any backlog writes."""
    ids = checkpoint_ids(root)
    status = {row["id"]: row for row in call(root, trust, "status")}
    rows = []
    for ident in ids:
        task = read_task(root, ident)
        row = status.get(ident, {})
        state = row.get("status", "missing")
        dependencies = [dep for dep in task["depends_on"]
                        if status.get(dep, {}).get("effective") != "done"]
        check = "not_run"
        checks = []
        if state == "awaiting_verification":
            try:
                checks = call(root, trust, "check", ident)["checks"]
                check = "pass" if checks and all(c["pass"] for c in checks) else "fail"
            except (ValueError, KeyError):
                check = "fail"
        if not task.get("required") or task["verification"] == "self":
            decision = "invalid_verification"
        elif state == "done":
            decision = "verified" if row.get("effective") == "done" else "stale"
        elif state != "awaiting_verification":
            decision = "implementation_required" if state == "open" else state
        elif dependencies:
            decision = "prerequisite_required"
        else:
            decision = "review_required" if check == "pass" else "evidence_required"
        rows.append({"id": ident, "status": state, "effective": row.get("effective"),
                     "verification": task["verification"], "decision": decision,
                     "dependencies": [{"id": dep, "status": status.get(dep, {}).get("status"),
                                       "effective": status.get(dep, {}).get("effective")}
                                      for dep in dependencies],
                     "mechanicalCheck": check, "checks": checks,
                     "recordedRemaining": task.get("provenance", {}).get("source_remaining", "")})
    counts = {}
    for row in rows:
        counts[row["decision"]] = counts.get(row["decision"], 0) + 1
    return {"schema": "qa-checkpoint-readiness-v1", "total": len(rows),
            "counts": counts, "trustConfigured": trust is not None,
            "readyForReview": all(r["decision"] in ("verified", "review_required") for r in rows),
            "attestationPerformed": False, "checkpoints": rows}


def final_checkpoint_ids(root, trust):
    """Require the complete checkpoint set before offering final review."""
    ids = checkpoint_ids(root)
    status = {row["id"]: row for row in call(root, trust, "status")}
    pending = []
    for ident in ids:
        task = read_task(root, ident)
        row = status.get(ident, {})
        if not task.get("required") or task["verification"] == "self":
            raise ValueError(ident + ": external verification required")
        if row.get("status") == "done" and row.get("effective") == "done":
            continue
        if row.get("status") != "awaiting_verification":
            raise ValueError(ident + ": checkpoint is not ready for final review")
        if any(status.get(dep, {}).get("effective") != "done" for dep in task["depends_on"]):
            raise ValueError(ident + ": prerequisite is not verified")
        pending.append(ident)
    return pending


def finish_reviewed(root, trust, actor, ids, states, receipts):
    """Apply the saved attestations only while the reviewed evidence is unchanged."""
    if len(ids) != len(receipts) or set(ids) != set(states) or len(set(ids)) != len(ids):
        raise ValueError("Incomplete review batch")
    with tempfile.TemporaryDirectory(prefix="qa-reviewed-") as directory:
        for ident, receipt in zip(ids, receipts):
            current = snapshot(root, trust, ident, actor)
            if fingerprint(current) != states[ident]:
                raise ValueError(ident + ": changed after review; remaining tasks not finished")
            receipt_file = Path(directory) / "receipt.json"
            write_bundle(receipt_file, receipt)
            result = call(root, trust, "finish", ident, "--rev", str(current[0]["revision"]),
                          "--actor", actor, "--receipt", str(receipt_file))
            if result.get("status") != "done":
                raise ValueError(ident + ": finish did not complete")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--trust", type=Path)
    parser.add_argument("--private-key", type=Path)
    parser.add_argument("--actor", default="anastasis-reviewer")
    parser.add_argument("--output", type=Path, default=Path.home() / "qa-review-bundle.json")
    select = parser.add_mutually_exclusive_group(required=True)
    select.add_argument("--task", action="append", help="Task ID; repeat to select more")
    select.add_argument("--all-pending", action="store_true", help="Select all pending product checkpoints and requirements")
    select.add_argument("--finalize-checkpoints", action="store_true",
                        help="Review and finish the 92 checkpoints in one confirmation when all are ready")
    select.add_argument("--check-readiness", action="store_true",
                        help="Print read-only checkpoint readiness without a signing key")
    args = parser.parse_args(argv)
    root = args.root.resolve(strict=True)
    if args.check_readiness:
        trust = args.trust.resolve(strict=True) if args.trust else None
        report = checkpoint_readiness(root, trust)
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return 0 if report["readyForReview"] else 1
    if not args.trust or not args.private_key:
        raise ValueError("Review requires a protected trust policy and reviewer private key")
    if not sys.stdin.isatty():
        raise ValueError("An interactive reviewer terminal is required")
    trust = args.trust.resolve(strict=True)
    key = private_file(args.private_key, root)
    output = args.output.expanduser().absolute()
    if output.parent.resolve(strict=True).is_relative_to(root):
        raise ValueError("Write the review bundle outside the repository")
    config = json.loads(trust.read_text(encoding="utf-8"))
    entry = config[args.actor]
    if entry["role"] != "human":
        raise ValueError("A configured human reviewer is required")
    pub = (trust.parent / entry["public_key"]).resolve(strict=True).read_text(encoding="utf-8")
    if args.finalize_checkpoints:
        ids = final_checkpoint_ids(root, trust)
        if not ids:
            print("ALL_92_CHECKPOINTS_VERIFIED")
            return 0
    elif args.all_pending:
        ids = []
        for path in sorted((root / ".backlog/tasks").glob("*.json")):
            t = json.loads(path.read_text(encoding="utf-8"))
            if (product_id(t["id"]) and t["status"] == "awaiting_verification"
                    and t["verification"] != "self"):
                ids.append(t["id"])
    else:
        ids = args.task
    if not ids or len(ids) != len(set(ids)):
        raise ValueError("No tasks selected or duplicate IDs")
    states = {}
    files = []
    for ident in ids:
        state = snapshot(root, trust, ident, args.actor)
        states[ident] = fingerprint(state)
        task, checks, hashes = state
        print("\n" + ident + "  " + task["title"])
        print("Verification:", task["verification"], "| worker:", task["worker"])
        for acceptance in task["acceptance"]:
            print("  " + acceptance["id"] + "  " + acceptance["statement"])
        print("Mechanical checks:", json.dumps(checks, ensure_ascii=False))
        for path, digest in hashes.items():
            if path not in files:
                files.append(path)
            print("  [" + str(files.index(path) + 1) + "] " + path + "  " + digest)
    if args.finalize_checkpoints:
        print("\nFinal checkpoint review. Enter attests the reviewed batch and marks these checkpoints done.")
        print("This does not authorize sales, production activity or release.")
    print("\nInspect the evidence and source before confirming.")
    while True:
        answer = input("Number to view a file, q to cancel, Enter to attest this reviewed batch: ").strip()
        if answer == "q":
            print("CANCELLED")
            return 0
        if not answer:
            break
        if answer.isdigit() and 1 <= int(answer) <= len(files):
            path = inside(root, files[int(answer) - 1])
            data = path.read_bytes()
            if len(data) > 1024 * 1024 or b"\0" in data:
                print("Open this file separately:", path)
            else:
                print(data.decode("utf-8", errors="replace"))
        else:
            print("Invalid choice")
    receipts = []
    for ident in ids:
        if fingerprint(snapshot(root, trust, ident, args.actor)) != states[ident]:
            raise ValueError(ident + ": changed after review; no bundle written")
        receipt = call(root, trust, "attest", ident, "--actor", args.actor, "--private-key", str(key))
        if fingerprint(snapshot(root, trust, ident, args.actor)) != states[ident]:
            raise ValueError(ident + ": changed during attestation; no bundle written")
        receipts.append(receipt)
    write_bundle(output, {"receipts": receipts, "public_key": pub})
    print("SAVED", output, "| signatures", len(receipts))
    if args.finalize_checkpoints:
        finish_reviewed(root, trust, args.actor, ids, states, receipts)
        if final_checkpoint_ids(root, trust):
            raise ValueError("Some checkpoints remain unverified")
        print("ALL_92_CHECKPOINTS_VERIFIED")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, KeyError, OSError, EOFError) as exc:
        print("REVIEW FAILED:", exc, file=sys.stderr)
        sys.exit(1)
