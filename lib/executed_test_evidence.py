"""Check explicit links between requirements, source calls and verified test receipts."""
import hashlib
import json
import re
from pathlib import Path

EXPECTED_IDS = set("""APQA-003 APQA-004 APQA-005 APQA-007 APQA-014 APQA-015 ECJA-005 ECJA-013 ECJA-015 ECJA-017 QBE-005 QBE-010 QBE-015 QBE-016 QBE-019 QBE-050 QBE-051 QBE-052 QBE-054 QBE-055 QBE-058 QBE-068 QBE-069 QBE-070 RIE-005 RIE-006 RIE-014 RIE-021 RIE-023 RIE-026 RIE-027 RIE-032 RIE-033 RIE-036 UEA-005 UEA-008 UEA-011 UEA-014 UEA-019 UEA-021 UEA-037 QBE-004 UEA-018 ECJA-011 RIE-016 UEA-034 RIE-029 RIE-037 APQA-001 APQA-013 QBE-035 APQA-006 ECJA-012 ECJA-008 UEA-031 UEA-032 RIE-019 RIE-022 RIE-002 RIE-003 RIE-004 RIE-007 UEA-002 UEA-003 RIE-035 RIE-038 UEA-017 QBE-002 ECJA-001 QBE-041 ECJA-007 QBE-042 QBE-047 APQA-022""".split())
TEST_HEAD = re.compile(r"^[ \t]*test\((['\"])([^\r\n]*?)\1", re.M)


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def source_lines(root, trace, name):
    require(isinstance(name, str) and re.fullmatch(r"[A-Za-z0-9_./-]+", name) and
            not name.startswith("/") and all(x not in {"", ".", ".."} for x in name.split("/")),
            "EVIDENCE_SOURCE_PATH")
    file = root / name
    require(file.is_file() and not file.is_symlink() and file.resolve().is_relative_to(root.resolve()),
            "EVIDENCE_SOURCE_FILE")
    raw = file.read_bytes()
    require(name in trace["files"] and hashlib.sha256(raw).hexdigest() == trace["files"][name]["sha256"],
            "EVIDENCE_SOURCE_HASH " + name)
    return raw.decode("utf-8").splitlines()


def validate_bindings(root, mapping, trace, requirements, manifest, receipt, *, expected_ids=EXPECTED_IDS, expected_count=77):
    require(mapping.get("version") == 1 and isinstance(mapping.get("rows"), list), "EVIDENCE_MAP")
    originals = {row["id"]: row for row in requirements}
    require(len(originals) == len(requirements), "EVIDENCE_ORIGINAL_IDS")
    suites = {s["file"]: set(s["requiredNames"]) for s in manifest["suites"]}
    reports = {r["file"]: set(r["names"]) for r in receipt["reports"]}
    require(len(suites) == len(manifest["suites"]) and len(reports) == len(receipt["reports"]),
            "EVIDENCE_DUPLICATE_SUITE")
    seen, ids, cache = set(), set(), {}

    def lines(name):
        if name not in cache:
            cache[name] = source_lines(root, trace, name)
        return cache[name]

    for row in mapping["rows"]:
        require(set(row) == {"id", "deliverable", "artifact", "symbol", "caller", "test", "scope"},
                "EVIDENCE_ROW_FIELDS")
        key, artifact, symbol = row["id"], row["artifact"], row["symbol"]
        caller, test = row["caller"], row["test"]
        require(key in originals and row["deliverable"] == originals[key]["deliverable"] and
                isinstance(row["scope"], str) and 0 < len(row["scope"]) <= 200 and
                re.fullmatch(r"[A-Za-z_$][A-Za-z0-9_$]*", symbol), "EVIDENCE_REQUIREMENT")
        require(set(caller) == {"path", "line"} and set(test) == {"path", "line", "name"},
                "EVIDENCE_LINK_FIELDS")
        identity = (key, artifact, symbol, test["path"], test["name"])
        require(identity not in seen, "EVIDENCE_DUPLICATE_BINDING")
        seen.add(identity)
        ids.add(key)
        link = trace["files"].get(artifact, {}).get("links", {}).get(symbol, {})
        require(caller in link.get("callerCandidates", []) and test in link.get("testCandidates", []),
                "EVIDENCE_TRACE_LINK " + key)
        require(test["name"] in suites.get(test["path"], set()) and
                test["name"] in reports.get(test["path"], set()), "EVIDENCE_TEST_NOT_EXECUTED " + key)
        lines(artifact)
        pattern = re.compile(r"(?<![A-Za-z0-9_$])" + re.escape(symbol) + r"\s*\(")
        for ref in (caller, test):
            source = lines(ref["path"])
            require(type(ref["line"]) is int and 0 < ref["line"] <= len(source) and
                    pattern.search(source[ref["line"] - 1]), "EVIDENCE_CALL_LINE " + key)
        test_source = "\n".join(lines(test["path"])[:test["line"]])
        heads = list(TEST_HEAD.finditer(test_source))
        require(heads and heads[-1].group(2) == test["name"], "EVIDENCE_TEST_NAME " + key)

    require(ids == expected_ids and len(seen) == expected_count, "EVIDENCE_BINDING_COVERAGE")
    return {"requirements": len(ids), "bindings": len(seen), "scope": "local test evidence only"}


def audit_bindings(root, manifest, receipt):
    mapping = read_json(root / "config/product-executed-test-evidence.json")
    trace = read_json(root / "config/product-implementation-trace.json")
    requirements = read_json(root / "config/product-traceability.json")["requirements"]
    return validate_bindings(root, mapping, trace, requirements, manifest, receipt)

SUPPLEMENTAL_IDS = frozenset("QBE-009 QBE-011 QBE-012 QBE-013 QBE-020 QBE-024 QBE-030 QBE-031 QBE-032 QBE-036 QBE-037 QBE-038 UEA-012 UEA-026 UEA-027 UEA-028 UEA-029 QBE-067 QBE-060 QBE-061 QBE-003 ECJA-006 QBE-043 QBE-053 QBE-023 QBE-065 QBE-028 APQA-002 APQA-018 ECJA-004 QBE-040 QBE-066 QBE-048".split())


def audit_supplemental_bindings(root, manifest, reports):
    """Check selected bindings against the actual supplemental gate results."""
    mapping = read_json(root / "config/product-supplemental-test-evidence.json")
    trace = read_json(root / "config/product-implementation-trace.json")
    requirements = read_json(root / "config/product-traceability.json")["requirements"]
    reviewed = {row["id"]: set(row["artifacts"]) for row in trace["rows"]}
    require(all(row["artifact"] in reviewed.get(row["id"], set()) for row in mapping["rows"]),
            "EVIDENCE_REVIEW_ARTIFACT")
    return validate_bindings(root, mapping, trace, requirements, manifest, {"reports": reports},
                             expected_ids=SUPPLEMENTAL_IDS, expected_count=len(SUPPLEMENTAL_IDS))
