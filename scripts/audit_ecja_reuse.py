#!/usr/bin/env python3
"""Verify the per-case reusable-code inventory against checked-in source bytes."""
import argparse
import collections
import hashlib
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = "lib/ecja-catalog.json"
ROLES = {"local-case", "component", "test-only"}
KINDS = {"local-case", "component", "test-only", "no-match"}
PLANNERS = {"lib/ecja-plan.mjs", "lib/ecja-execution-plan.mjs", "lib/qbe-execution-plan.mjs"}


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def source_bytes(root, path):
    require(isinstance(path, str) and re.fullmatch(r"[A-Za-z0-9_./-]+", path)
            and not path.startswith("/") and ".." not in path.split("/"), "SOURCE_PATH")
    file = (root / path).resolve()
    require(file.is_relative_to(root.resolve()) and file.is_file(), "SOURCE_MISSING " + path)
    return file.read_bytes()


def verify_source_revisions(document, root):
    revisions = document.get("sourceRevisions", [])
    require(isinstance(revisions, list), "SOURCE_REVISION_TYPE")
    seen = set()
    for entry in revisions:
        require(isinstance(entry, dict) and set(entry) == {
            "path", "baseCommit", "previousSha256", "sha256", "reason"}, "SOURCE_REVISION_SHAPE")
        path, commit, previous, current = (entry[k] for k in ("path", "baseCommit", "previousSha256", "sha256"))
        require(isinstance(path, str) and path not in seen and path in document["sourceHashes"] and
                isinstance(commit, str) and re.fullmatch(r"[a-f0-9]{40}", commit) and
                isinstance(previous, str) and re.fullmatch(r"[a-f0-9]{64}", previous) and
                isinstance(current, str) and re.fullmatch(r"[a-f0-9]{64}", current) and previous != current and
                isinstance(entry["reason"], str) and len(entry["reason"].strip()) >= 20, "SOURCE_REVISION_INVALID")
        seen.add(path)
        require(document["sourceHashes"][path] == current, "SOURCE_REVISION_CURRENT_HASH")
        def git(*args):
            try:
                return subprocess.check_output(["git", *args], cwd=root, stderr=subprocess.PIPE, timeout=30)
            except (OSError, subprocess.SubprocessError) as error:
                raise ValueError("SOURCE_REVISION_HISTORY") from error
        git("merge-base", "--is-ancestor", commit, "HEAD")
        historical = git("show", commit + ":" + path)
        prior_manifest = json.loads(git("show", commit + ":config/product-ecja-reuse.json"))
        require(hashlib.sha256(historical).hexdigest() == previous and
                prior_manifest["sourceHashes"].get(path) == previous, "SOURCE_REVISION_PREVIOUS_HASH")

def validate(document, root=ROOT):
    require(document.get("version") == 1 and
            re.fullmatch(r"[a-f0-9]{40}", document.get("reviewBaseCommit", "")), "REVIEW_HEADER")
    components, hashes, rows = (document[k] for k in ("components", "sourceHashes", "cases"))
    require(isinstance(components, dict) and isinstance(hashes, dict) and isinstance(rows, list), "REVIEW_TYPE")
    inspected = document["inspectionPaths"]
    require(isinstance(inspected, list) and len(inspected) == len(set(inspected)), "INSPECTION_PATHS")
    paths = {component["path"] for component in components.values()} | set(inspected) | {CATALOG}
    require(set(hashes) == paths and not paths.intersection(PLANNERS), "SOURCE_SET")
    verify_source_revisions(document, root)
    sources = {}
    for path, digest in hashes.items():
        raw = source_bytes(root, path)
        require(re.fullmatch(r"[a-f0-9]{64}", digest) and hashlib.sha256(raw).hexdigest() == digest,
                "SOURCE_HASH " + path)
        sources[path] = raw.decode("utf-8").split("\n")
    for name, component in components.items():
        path, line, anchor, role = (component[k] for k in ("path", "line", "anchor", "role"))
        require(re.fullmatch(r"[a-z][A-Za-z0-9]*", name) and role in ROLES and
                type(line) is int and 1 <= line <= len(sources[path]) and
                isinstance(anchor, str) and anchor and anchor in sources[path][line - 1],
                "COMPONENT_ANCHOR " + name)
    catalog = json.loads(source_bytes(root, CATALOG))["cases"]
    expected_ids = ["ECJA-T%03d" % n for n in range(1, 122)]
    require([c["id"] for c in catalog] == expected_ids and
            [r["id"] for r in rows] == expected_ids, "CASE_SET")
    used = set()
    for row, original in zip(rows, catalog):
        refs, kind = row["components"], row["disposition"]
        require(row["title"] == original["title"] and kind in KINDS and
                isinstance(row["reason"], str) and len(row["reason"].strip()) >= 20 and
                isinstance(refs, list) and len(refs) == len(set(refs)) and
                all(ref in components for ref in refs), "CASE_REVIEW " + row["id"])
        roles = {components[ref]["role"] for ref in refs}
        expected_kind = next((role for role in ("local-case", "component", "test-only") if role in roles), "no-match")
        require(kind == expected_kind, "CASE_DISPOSITION " + row["id"])
        used.update(refs)
    require(used == set(components), "UNUSED_COMPONENT")
    return dict(sorted(collections.Counter(r["disposition"] for r in rows).items()))


def render(document):
    def cell(value):
        return str(value).replace("|", r"\|").replace("\n", " ")
    lines = [
        "# Reusable code for the ECJA case catalog", "",
        "This review covers all 121 rows of Appendix B. It records source references outside the central planner.",
        "A local case runs only against a controlled fixture. A component covers part of a case. Test-only code needs adaptation.",
        "No-match records the outcome of the inspected sources and does not prove that no implementation exists elsewhere.",
        "These references do not certify merchant behavior or customer-gateway execution.", "",
        "| Case | Disposition | Reusable sources | Review |", "|---|---|---|---|"
    ]
    for row in document["cases"]:
        links = []
        for ref in row["components"]:
            c = document["components"][ref]
            links.append("[" + ref + "](../" + c["path"] + "#L" + str(c["line"]) + ")")
        lines.append("| " + row["id"] + " · " + cell(row["title"]) + " | " + row["disposition"] +
                     " | " + ", ".join(links) + " | " + cell(row["reason"]) + " |")
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    document = json.loads((ROOT / "config/product-ecja-reuse.json").read_text())
    counts = validate(document)
    target = ROOT / "docs/ecja-code-reuse.md"
    if args.write:
        target.write_text(render(document), encoding="utf-8")
    else:
        require(target.read_text(encoding="utf-8") == render(document), "REUSE_REPORT_STALE")
    print("INDEPENDENT_ECJA_REUSE " + json.dumps(counts, sort_keys=True))


if __name__ == "__main__":
    main()
