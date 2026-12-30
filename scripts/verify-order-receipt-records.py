#!/usr/bin/env python3
"""Verify the exact synthetic order receipts printed by the independent CI audit."""
import argparse
import base64
import hashlib
import json
import re
import sys
import zlib
from pathlib import Path

DIGEST = re.compile(r"[0-9a-f]{64}\Z")
LIMIT = 2 * 1024 * 1024


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def verify(records, expected_count=20):
    require(isinstance(records, list) and len(records) == expected_count, "ORDER_COUNT")
    scenarios, orders, receipts = set(), set(), set()
    for row in records:
        scenario, scope, digest = row["scenario"], row["scope"], row["receipt"]
        require(isinstance(scenario, str) and scenario not in scenarios and
                isinstance(scope, dict) and scope.get("orderId") not in orders and
                isinstance(digest, str) and DIGEST.fullmatch(digest) and digest not in receipts,
                "ORDER_IDENTITY")
        scenarios.add(scenario)
        orders.add(scope["orderId"])
        receipts.add(digest)
        encoded = row["receiptGzip"]
        require(isinstance(encoded, str) and len(encoded) <= LIMIT, "RECEIPT_SIZE")
        compressed = base64.b64decode(encoded, validate=True)
        inflater = zlib.decompressobj(16 + zlib.MAX_WBITS)
        raw = inflater.decompress(compressed, LIMIT + 1)
        require(len(raw) <= LIMIT and inflater.eof and not inflater.unused_data and not inflater.unconsumed_tail,
                "RECEIPT_COMPRESSION")
        require(hashlib.sha256(raw).hexdigest() == digest, "RECEIPT_DIGEST")
        receipt = json.loads(raw)
        require(receipt.get("synthetic") is True and receipt.get("scope") == scope, "RECEIPT_SCOPE")
        outcomes = receipt["outcomes"]
        require(sorted(r["engine"] for r in outcomes) == ["chromium", "firefox", "webkit"], "RECEIPT_BROWSERS")
        observed = [{"engine": r["engine"], "status": r["status"],
                     "findings": [f["source"] + ":" + f["field"] for f in r["modelFindings"]]}
                    for r in outcomes]
        require(observed == row["actual"], "RECEIPT_OUTCOMES")
        for entry in observed:
            require(entry["status"] == row["expected"]["status"] and
                    sorted(entry["findings"]) == sorted(row["expected"]["findings"]), "RECEIPT_EXPECTATION")
        for lang in ("el", "en"):
            require(DIGEST.fullmatch(row["printed"][lang]) and
                    receipt["files"]["premium-" + lang + ".pdf"] == row["printed"][lang], "RECEIPT_PDF")
    return len(receipts)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, nargs="?", help="JSON array or CI log containing ORDER_EVIDENCE lines")
    parser.add_argument("--single-stdin", action="store_true")
    args = parser.parse_args()
    if args.single_stdin:
        require(args.input is None, "INPUT_CONFLICT")
        print("ORDER_RECEIPTS_VERIFIED", verify([json.load(sys.stdin)], expected_count=1))
        return
    require(args.input is not None, "INPUT_REQUIRED")
    text = args.input.read_text(encoding="utf-8")
    if text.lstrip().startswith("["):
        records = json.loads(text)
    else:
        records = [json.loads(line.split("ORDER_EVIDENCE ", 1)[1])
                   for line in text.splitlines() if "ORDER_EVIDENCE " in line]
    print("ORDER_RECEIPTS_VERIFIED", verify(records))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, KeyError, TypeError, OSError, zlib.error) as error:
        print("ORDER_RECEIPTS_FAILED", error, file=sys.stderr)
        sys.exit(1)
