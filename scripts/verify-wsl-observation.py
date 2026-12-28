#!/usr/bin/env python3
"""Check WSL observations and optionally verify a registered signer."""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from lib.wsl_observation_validation import (
    MAX_LOG_BYTES, parse_log, validate_observation, verify_signed_observation,
)


def main():
    parser = argparse.ArgumentParser(description="Check a WSL observation or a registered signed observation.")
    parser.add_argument("log", help="Log path or - for stdin")
    parser.add_argument("--trust", help="Absolute path to the separately registered private trust file")
    parser.add_argument("--expected-commit", help="Independently pinned 40-character source commit")
    args = parser.parse_args()
    if bool(args.trust) != bool(args.expected_commit):
        parser.error("--trust and --expected-commit must be supplied together")
    try:
        if args.log == "-":
            raw = sys.stdin.buffer.read(MAX_LOG_BYTES + 1)
        else:
            with open(args.log, "rb") as stream:
                raw = stream.read(MAX_LOG_BYTES + 1)
        if args.trust:
            result = verify_signed_observation(raw, args.trust, args.expected_commit, ROOT)
        else:
            result = validate_observation(parse_log(raw), ROOT)
    except (ValueError, KeyError, TypeError, OSError, UnicodeError, RecursionError):
        print(json.dumps({"status": "INVALID_WSL_OBSERVATION",
                          "checkpointCertification": "NOT_PERFORMED"}))
        return 2
    print(json.dumps(result, indent=2))
    return 0 if result["status"] in ("CONSISTENT_WSL_OBSERVATION", "VERIFIED_REGISTERED_WSL_OBSERVATION") else 2


if __name__ == "__main__":
    sys.exit(main())
