#!/usr/bin/env python3
"""Check partial technical witnesses against the original design inventory."""
import argparse
import csv
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DESIGN = ROOT / "design/qa-workstation-2.0"

def build():
    with (DESIGN / "BACKLOG.csv").open(newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    witnesses = json.loads((DESIGN / "technical-witnesses.json").read_text())
    reuse = json.loads((ROOT / "docs/universal-qa/reuse-map.json").read_text())
    sources = {r["id"]: r for r in reuse["items"]}
    ids = {r["id"] for r in rows}
    if len(rows) != 93 or len(ids) != 93 or ids != set(sources) or not set(witnesses) <= ids:
        raise ValueError("UQA_CROSSWALK_IDS")
    result = []
    for row in rows:
        ident = row["id"]
        witness = None
        if ident in witnesses:
            module, name = witnesses[ident]
            if not module.replace("-", "").isalnum():
                raise ValueError("UQA_CROSSWALK_PATH")
            path = "tests/universal-qa/" + module + ".test.mjs"
            raw = (ROOT / path).read_bytes()
            if ("test('" + name + "'").encode() not in raw:
                raise ValueError("UQA_CROSSWALK_NAME " + ident)
            witness = {"path": path, "name": name, "sha256": hashlib.sha256(raw).hexdigest()}
        result.append({"id": ident, "title": row["title"], "acceptance": row["acceptance"],
            "candidateSources": sources[ident]["candidateSources"],
            "candidateFix": sources[ident]["candidateFix"],
            "technicalDisposition": "PARTIAL_WITNESS" if witness else "UNASSESSED",
            "witness": witness, "fullAcceptanceVerified": False})
    return {"schema": 1, "scope": "Source-bound partial witnesses only. Test execution is recorded by CI; full acceptance requires criterion review.",
            "items": result}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--execution-log", type=Path)
    args = parser.parse_args()
    output = DESIGN / "technical-crosswalk.json"
    report = build()
    if args.execution_log:
        log = args.execution_log.read_text(encoding="utf-8")
        for row in report["items"]:
            witness = row["witness"]
            if witness and not any(line.startswith("✔ " + witness["name"] + " (")
                                   for line in log.splitlines()):
                raise ValueError("UQA_CROSSWALK_NOT_EXECUTED " + row["id"])
    data = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.check:
        if not output.exists() or output.read_text(encoding="utf-8") != data:
            raise SystemExit("UQA_CROSSWALK_STALE")
    else:
        output.write_text(data, encoding="utf-8")
    print("UQA_CROSSWALK", len(json.loads(data)["items"]), "rows")

if __name__ == "__main__":
    main()
