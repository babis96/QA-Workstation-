#!/usr/bin/env python3
"""Collect mechanical review inputs. This does not certify any task."""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
GATES = [f"QA-010{i}" for i in range(1, 7)] + [f"QA-020{i}" for i in range(1, 9)]
OUTPUT = ".backlog/verification-handoff.json"


def literal_references(names, test_sources):
    """Report textual references only. A match does not establish test coverage."""
    return {name: sorted(path for path, source in test_sources.items() if name in source)
            for name in sorted(set(names))}


def load_protocol(root):
    spec = importlib.util.spec_from_file_location("qa_backlog_protocol", root / ".backlog/backlog.py")
    if spec is None or spec.loader is None:
        raise ValueError("Cannot load backlog protocol")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    project = module.Project(root)
    tasks = project.load()
    return tasks, module.Context(project, tasks)


def make_report(root):
    tasks, context = load_protocol(root)
    gates, hashes = [], {}
    for ident in GATES:
        task = tasks[ident]
        check = task["acceptance"][0]["check"]
        path = check["path"]
        raw, review_hash = context.file_bytes(path)
        review = json.loads(raw)
        observations = context.checks(task)
        valid = all(item["pass"] for item in observations)
        entries = {}
        for task_id, entry in sorted(review["tasks"].items()):
            sources = {}
            for artifact in entry["artifacts"]:
                content, digest = context.file_bytes(artifact)
                hashes[artifact] = digest
                if ".test." in artifact or "/test_" in artifact:
                    sources[artifact] = content.decode("utf-8")
            names = [name for group in entry["checks"].values() for name in group]
            entries[task_id] = {
                "disposition": entry["disposition"],
                "literalTestReferences": literal_references(names, sources),
            }
        gates.append({"id": ident, "status": task["status"], "review": path,
                      "reviewSha256": review_hash, "structurallyValid": valid,
                      "entries": entries})
    return {"schema": "qa-verification-handoff-v1",
            "scope": "Mechanical observations only. Literal references do not establish coverage. Independent verification is required.",
            "summary": {"structurallyValid": sum(g["structurallyValid"] for g in gates),
                        "gates": len(gates)},
            "gates": gates, "artifactSha256": dict(sorted(hashes.items()))}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="compare with the saved observation")
    args = parser.parse_args()
    data = (json.dumps(make_report(ROOT), ensure_ascii=False, indent=2, sort_keys=True) + "\n").encode()
    target = ROOT / OUTPUT
    if args.check:
        if not target.is_file() or target.read_bytes() != data:
            print("Verification handoff is missing or stale", file=sys.stderr)
            return 1
    else:
        target.write_bytes(data)
    print("HANDOFF " + hashlib.sha256(data).hexdigest())
    return 0


if __name__ == "__main__":
    sys.exit(main())
