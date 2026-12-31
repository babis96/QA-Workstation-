#!/usr/bin/env python3
"""Read-only first-client readiness assessment. Never grants execution."""
import argparse
import importlib.util
import json
import sys
from pathlib import Path

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from lib.first_client_readiness import assess

spec = importlib.util.spec_from_file_location("qa_backlog", ROOT / ".backlog/backlog.py")
backlog = importlib.util.module_from_spec(spec)
spec.loader.exec_module(backlog)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--trust", help="Protected native backlog verifier policy")
    parser.add_argument("--external-evidence", help="Absolute private signed evidence manifest")
    args = parser.parse_args()
    try:
        result = assess(ROOT, backlog, args.trust, args.external_evidence)
        print(json.dumps(result, indent=2))
        return 0 if result["gates"]["G1"] == "READY_TO_ACCEPT" else 2
    except (OSError, ValueError, KeyError, backlog.Error) as exc:
        print(json.dumps({"gates": {"G0": "NO_GO", "G1": "NO_GO"}, "reason": type(exc).__name__}))
        return 2


if __name__ == "__main__":
    sys.exit(main())
