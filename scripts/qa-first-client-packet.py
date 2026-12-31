#!/usr/bin/env python3
"""Print read-only review packets for original first-client requirements."""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from lib.first_client_review_packets import build_packets


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    selection = parser.add_mutually_exclusive_group(required=True)
    selection.add_argument("--ids", nargs="+", help="Original requirement or checkpoint IDs")
    selection.add_argument("--all", action="store_true", help="Include every routed original ID")
    parser.add_argument("--expect", help="Reject a changed or dirty packet")
    args = parser.parse_args()
    try:
        report = build_packets(ROOT, args.ids)
        if args.expect and (not report["clean"] or report["packetSha256"] != args.expect):
            raise ValueError("PACKET_CHANGED_OR_DIRTY")
        print(json.dumps(report, ensure_ascii=False, indent=2))
    except (ValueError, KeyError, OSError) as exc:
        print("PACKET_FAILED", str(exc), file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
