#!/usr/bin/env python3
"""Describe Git objects or verify them against an independently supplied digest."""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "lib"))
from integrated_git_verifier import describe, verify

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--repo", type=Path, default=ROOT)
parser.add_argument("--describe", metavar="COMMIT")
parser.add_argument("--manifest", type=Path, default=ROOT / "config/integrated-git-manifest.json")
parser.add_argument("--manifest-sha256")
parser.add_argument("--candidate")
args = parser.parse_args()
try:
    if args.describe:
        if args.manifest_sha256 or args.candidate:
            parser.error("--describe cannot be combined with verification options")
        result = describe(args.repo, args.describe)
    else:
        if not args.manifest_sha256:
            parser.error("--manifest-sha256 must come from a separately trusted source")
        result = verify(args.repo, args.manifest.read_bytes(), args.manifest_sha256, args.candidate)
    print(json.dumps(result, indent=2, ensure_ascii=False))
except (ValueError, KeyError, TypeError, OSError) as exc:
    print("FAIL " + str(exc), file=sys.stderr)
    sys.exit(1)
