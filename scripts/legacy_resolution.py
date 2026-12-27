#!/usr/bin/env python3
"""Resolve historical namespaces without treating matching IDs as equivalent work."""
import argparse
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REVIEW_SHA = "df5bfab7eb382abc25541016a904418fba0db343ee7dee4126aad499a501eaec"
REFERENCE = re.compile(r"(?<![A-Z0-9-])(REPORT-TB|TB|CP)[-‐‑–—]?(\d{3})(?:\s*(?:–|—|-|έως)\s*(?:(?:REPORT-TB|TB|CP)[-‐‑–—]?)?(\d{3}))?(?![A-Z0-9])", re.I)
LAUNCH = re.compile(r"(?<![A-Z0-9-])L(0[1-6])(?:\s*[–-]\s*L?(0[1-6]))?(?![A-Z0-9])")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def digest(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def references(text):
    result = []
    for m in REFERENCE.finditer(text):
        first, last = int(m[2]), int(m[3] or m[2])
        require(first <= last <= first + 100, "LEGACY_RANGE")
        for n in range(first, last + 1):
            result.append({"namespace": m[1].upper(), "id": f"{m[1].upper()}-{n:03}",
                           "kind": "range" if m[3] else "explicit"})
    for m in LAUNCH.finditer(text):
        first, last = int(m[1]), int(m[2] or m[1])
        require(first <= last, "LEGACY_L_RANGE")
        for n in range(first, last + 1):
            result.append({"namespace": "L", "id": f"L{n:02}",
                           "kind": "range" if m[2] else "explicit"})
    return result


def build(crosswalk, trace, checkpoints, review):
    require(review["version"] == 1, "LEGACY_REVIEW_VERSION")
    entries, targets = {}, defaultdict(list)
    for entry in crosswalk["legacyEntries"]:
        require(entry["key"] not in entries, "LEGACY_DUPLICATE_ENTRY")
        entries[entry["key"]] = entry
        namespace = "TB" if entry["namespace"] == "COMPETITIVE-TB" else entry["namespace"]
        targets[(namespace, entry["id"])].append(entry["key"])
    requirements = {r["id"]: r for r in trace["requirements"]}
    packages = {p["id"]: p for p in checkpoints["packages"]}
    fixes = {p["id"]: p for p in checkpoints["checkpoints"]}
    require(len(requirements) == 200 and len(packages) == 53 and len(fixes) == 92,
            "LEGACY_OWNER_COUNTS")
    decisions = {}
    for d in review["decisions"]:
        key = (d["owner"], d["field"], d["namespace"], d["id"])
        require(key not in decisions and isinstance(d.get("reason"), str) and d["reason"].strip(),
                "LEGACY_DUPLICATE_REVIEW")
        decisions[key] = d
    used, seen, rows = set(), set(), []

    def add(owner, field, ref, context):
        namespace, ident = ref["namespace"], ref["id"]
        key = (owner, field, namespace, ident)
        require(key not in seen, "LEGACY_DUPLICATE_REFERENCE")
        seen.add(key)
        choices = targets.get((namespace, ident), [])
        require(choices, "LEGACY_UNRESOLVED_REFERENCE")
        if "targets" in ref:
            require(ref["targets"] == choices and ref["ambiguous"] == (len(choices) > 1)
                    and ref["unresolved"] is False, "LEGACY_CANDIDATES_CHANGED")
        if len(choices) > 1:
            require(key in decisions, "LEGACY_REVIEW_REQUIRED")
            decision = decisions[key]
            require(decision["target"] in choices and decision["contextSha256"] == digest(context),
                    "LEGACY_REVIEW_STALE")
            target, selection = decision["target"], "reviewed-namespace"
            used.add(key)
        else:
            target, selection = choices[0], "source-unique"
        rows.append({"owner": owner, "field": field, "namespace": namespace, "id": ident,
                     "kind": ref["kind"], "target": target, "source": entries[target]["source"],
                     "selection": selection})

    def requirement_context(r, field):
        if field in ("reuseAnchor", "deliverable"):
            return r[field]
        match = re.fullmatch(r"planningMapping/(\d+)/(\d+)", field)
        require(match is not None, "LEGACY_CONTEXT_FIELD")
        return r["planningMappings"][int(match[1])]["columns"][int(match[2])]

    require([r["id"] for r in crosswalk["requirements"]] == list(requirements), "LEGACY_REQUIREMENT_IDS")
    for r in crosswalk["requirements"]:
        for ref in r["references"]:
            add(r["id"], ref["field"], ref, requirement_context(requirements[r["id"]], ref["field"]))
    require([p["id"] for p in crosswalk["packages"]] == list(packages), "LEGACY_PACKAGE_IDS")
    for p in crosswalk["packages"]:
        for ref in p["legacyReferences"]:
            add(p["id"], ref["field"], ref, packages[p["id"]]["description"])
    for fix in checkpoints["checkpoints"]:
        unique = set()
        for ref in references(fix["description"]):
            key = (ref["namespace"], ref["id"])
            if key in unique:
                continue
            unique.add(key)
            add(fix["id"], "fixDescription", ref, fix["description"])
    require(used == set(decisions), "LEGACY_UNUSED_REVIEW")
    legacy_namespaces = defaultdict(list)
    for entry in crosswalk["legacyEntries"]:
        legacy_namespaces[entry["namespace"]].append(entry["key"])
    phase = crosswalk["phaseIndex"]
    require([p["id"] for p in phase["planning"]] == list("ABCDEF") and
            {a["alias"][0] for a in phase["scenarioAliases"]} == set("EFGH"),
            "LEGACY_PHASE_NAMESPACES")
    indexes = {"legacyNamespaces": dict(legacy_namespaces), "planningPhases": phase["planning"],
               "productPackages": phase["product"], "fixGroups": phase["fixGroups"],
               "scenarioAliases": phase["scenarioAliases"]}
    return {"version": 1, "scope": "Textual namespace mapping only. Product behavior and acceptance remain separate.",
            "summary": {"requirements": len(requirements), "fixes": len(fixes), "packages": len(packages),
                        "references": len(rows), "reviewed": len(used), "unresolved": 0},
            "indexes": indexes, "rows": rows}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--print", action="store_true", dest="print_map")
    args = parser.parse_args()
    review_bytes = (ROOT / "config/product-legacy-resolutions.json").read_bytes()
    require(hashlib.sha256(review_bytes).hexdigest() == REVIEW_SHA, "LEGACY_REVIEW_PIN")
    result = build(read("config/product-legacy-crosswalk.json"), read("config/product-traceability.json"),
                   read("config/product-checkpoints.json"), json.loads(review_bytes))
    if args.print_map:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        require(result == read("config/product-legacy-resolved-map.json"), "LEGACY_MAP_STALE")
        print("INDEPENDENT_LEGACY_RESOLUTION " + json.dumps(result["summary"], sort_keys=True))


if __name__ == "__main__":
    main()
