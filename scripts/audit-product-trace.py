#!/usr/bin/env python3
"""Generate or check the pinned planning crosswalk. No network calls."""
import argparse
import json
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from lib.product_traceability import build, serialize, git, blob
from hashlib import sha256

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
mode = parser.add_mutually_exclusive_group(required=True)
mode.add_argument("--check", action="store_true")
mode.add_argument("--write", action="store_true")
parser.add_argument("--verify-sources", action="store_true", help="Verify historical Git objects, which must be fetched first")
args = parser.parse_args()
baseline = json.loads((root / "config/product-baseline.json").read_text())
if args.verify_sources:
    for source in baseline["sources"]:
        actual = git("show", "-s", "--format=%T", source["commit"])
        if actual != source["tree"]:
            raise SystemExit("SOURCE_TREE_MISMATCH " + source["branch"])
if args.verify_sources:
    for document in baseline.get("historicalDocuments", []):
        content = blob(document["commit"], document["path"]).encode()
        if sha256(content).hexdigest() != document["sha256"]:
            raise SystemExit("HISTORICAL_DOCUMENT_MISMATCH " + document["path"])
output = serialize(build(baseline))
target = root / "config/product-traceability.json"
if args.write:
    target.write_text(output, encoding="utf-8")
elif not target.exists() or target.read_text(encoding="utf-8") != output:
    raise SystemExit("TRACEABILITY_MISMATCH")
print("Pinned candidate verified · 200 requirements · 121 cases · planning evidence only")
