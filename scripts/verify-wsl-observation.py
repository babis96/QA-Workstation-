#!/usr/bin/env python3
"""Check one WSL observation in a log or stdin. No machine attestation is performed."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from lib.wsl_observation_validation import MAX_LOG_BYTES, parse_log, validate_observation


def main():
    if len(sys.argv) != 2:
        print("Usage: verify-wsl-observation.py LOG_PATH|-", file=sys.stderr)
        return 2
    try:
        if sys.argv[1] == "-":
            raw = sys.stdin.buffer.read(MAX_LOG_BYTES + 1)
        else:
            with open(sys.argv[1], "rb") as stream:
                raw = stream.read(MAX_LOG_BYTES + 1)
        result = validate_observation(parse_log(raw), ROOT)
    except (ValueError, KeyError, TypeError, OSError, UnicodeError, RecursionError):
        print(json.dumps({"status": "INVALID_WSL_OBSERVATION",
                          "checkpointCertification": "NOT_PERFORMED"}))
        return 2
    print(json.dumps(result, indent=2))
    return 0 if result["status"] == "CONSISTENT_WSL_OBSERVATION" else 2


if __name__ == "__main__":
    sys.exit(main())
