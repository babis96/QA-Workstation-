"""Offline bridge for certified onboarding modules; no inferred roles."""
import json
import sys
from normalize_inventory import normalize_inventory
from discover_selectors import discover_selectors

def analyze(rows):
    normalized = normalize_inventory(rows)
    groups = discover_selectors([{"selector": row["selector"], "role": "unknown"} for row in normalized])
    return {"inventory": normalized, "groups": groups, "ready": False, "role_inference": "pending"}

if __name__ == "__main__":
    print(json.dumps(analyze(json.load(sys.stdin))))
