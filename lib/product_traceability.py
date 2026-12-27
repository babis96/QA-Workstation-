"""Build a reproducible planning crosswalk from pinned Git objects.

References found by text search are candidates, never execution evidence.
"""
import json
import re
import subprocess

ID = r"(?:QBE|APQA|UEA|ECJA|RIE)-\d{3}"
LEGACY = r"(?:REPORT-TB|TB|CP)-\d{3}|L0[1-4]"


def git(*args):
    return subprocess.check_output(["git", *args], text=True, encoding="utf-8").strip()


def blob(commit, path):
    return subprocess.check_output(["git", "show", f"{commit}:{path}"], encoding="utf-8")


def rows(text):
    for line_no, line in enumerate(text.splitlines(), 1):
        if line.startswith("|") and line.endswith("|"):
            yield line_no, [part.strip() for part in line[1:-1].split("|")]


def verify_candidate(candidate):
    commit = candidate["commit"]
    actual = git("show", "-s", "--format=%T %P", commit).split()
    if actual != [candidate["tree"], candidate["parent"]]:
        raise ValueError("CANDIDATE_TREE_OR_PARENT_MISMATCH")
    return commit


def build(baseline):
    commit = verify_candidate(baseline["candidate"])
    backlog = blob(commit, "PRODUCT_MASTER_BACKLOG.md")
    design = blob(commit, "design/QA_BUSINESS_ENGINE_MASTER_DESIGN.md")
    canonical = {}
    for line, cols in rows(backlog):
        if len(cols) != 8 or not cols[0].isdigit() or not re.fullmatch(ID, cols[1]):
            continue
        _, key, phase, dependency, deliverable, anchor, disposition, historical = cols
        if key in canonical:
            raise ValueError("DUPLICATE_REQUIREMENT_" + key)
        canonical[key] = {"id": key, "phase": phase, "prerequisite": dependency,
                          "deliverable": deliverable, "reuseAnchor": anchor,
                          "sourceDisposition": disposition, "historicalStatus": historical,
                          "backlogLine": line, "planningMappings": []}
    if len(canonical) != 200:
        raise ValueError("REQUIREMENT_COUNT_MISMATCH")
    start = design.index("## Implementation Traceability Matrix — verified source tranche 1")
    end = design.index("200/200 unique TB rows represented")
    first_line = design[:start].count("\n")
    for line, cols in rows(design[start:end]):
        if not cols or not re.fullmatch(ID, cols[0]):
            continue
        key = cols[0]
        if key not in canonical:
            raise ValueError("UNKNOWN_REQUIREMENT_" + key)
        canonical[key]["planningMappings"].append({"designLine": first_line + line,
                                                   "columns": cols[1:]})
    missing = [key for key, row in canonical.items() if not row["planningMappings"]]
    if missing:
        raise ValueError("MISSING_PLANNING_MAPPING_" + ",".join(missing))
    # Preserve namespaced references without claiming that matching numbers are equivalent.
    legacy = {}
    for source in ["PRODUCT_MASTER_BACKLOG.md", "design/QA_BUSINESS_ENGINE_MASTER_DESIGN.md",
                   "design/QA_REPORT_EXCELLENCE_TB.md", "QA-COMPETITIVE-ADVANTAGE-TB.md"]:
        for line_no, line in enumerate(blob(commit, source).splitlines(), 1):
            for key in sorted(set(re.findall(r"(?<![A-Z0-9-])(?:" + LEGACY + r")(?![A-Z0-9-])", line))):
                legacy.setdefault(source + "::" + key, []).append(line_no)
    for document in baseline.get("historicalDocuments", []):
        for key, lines in document["references"].items():
            legacy[document["commit"] + ":" + document["path"] + "::" + key] = lines
    catalog = json.loads(blob(commit, "lib/ecja-catalog.json"))["cases"]
    tables = json.loads(blob(commit, "lib/ecja-specifications.json"))["tables"]
    expected = [f"ECJA-T{i:03}" for i in range(1, 122)]
    if [c["id"] for c in catalog] != expected or len(tables) != 6:
        raise ValueError("CATALOG_MISMATCH")
    indexed = []
    for table in tables:
        keys = [r["id"] for r in table]
        if len(keys) != len(set(keys)) or set(keys) != set(expected):
            raise ValueError("SPECIFICATION_IDS_MISMATCH")
        indexed.append({r["id"]: r["fields"] for r in table})
    cases = [{"id": c["id"], "title": c["title"], "specificationFields":
              [table[c["id"]] for table in indexed], "executionStatus": "UNVERIFIED"}
             for c in catalog]
    return {"version": 1, "sourceCommit": commit, "scope": "planning references only",
            "requirements": list(canonical.values()), "legacyReferences": legacy,
            "cases": cases}


def serialize(data):
    return json.dumps(data, ensure_ascii=False, indent=2) + "\n"
