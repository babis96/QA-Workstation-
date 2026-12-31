#!/usr/bin/env python3
"""Verify the pinned historical output review and its named test bindings."""
import hashlib
import json
from pathlib import Path
import subprocess
import re

ROOT = Path(__file__).resolve().parents[1]


def require(condition, message):
    if not condition:
        raise ValueError(message)


def main():
    tracked = set(subprocess.check_output(
        ["git", "ls-files", "-z"], cwd=ROOT, text=True).split("\0"))

    def read(rel):
        require(isinstance(rel, str) and rel in tracked, "UNTRACKED_REVIEW_SOURCE " + str(rel))
        file = ROOT / rel
        require(not file.is_symlink() and file.resolve().is_relative_to(ROOT) and file.is_file(),
                "UNSAFE_REVIEW_SOURCE " + rel)
        return file.read_bytes()

    review = json.loads(read("config/legacy-output-review.json"))
    require(review.get("version") == 1, "REVIEW_VERSION")
    routes, additional = review["routes"], review["additional"]
    require([r["id"] for r in routes] == [f"OUT-{i:03d}" for i in range(1, 61)], "ROUTE_IDS")
    require([r["id"] for r in additional] == [f"EXP-{i:03d}" for i in range(1, 23)], "EXTRA_IDS")
    rows = routes + additional
    paths = {r["path"] for r in rows}
    require(len(paths) == len(rows), "DUPLICATE_REVIEW_PATH")
    inventory = json.loads(read("config/phase-eh-export-register.json"))
    support_paths = {r["path"] for r in review["support"]}
    require(len(support_paths) == len(review["support"]) and not (support_paths & paths), "DUPLICATE_SUPPORT_PATH")
    require(all(r["path"] in paths | support_paths for r in inventory), "UNREVIEWED_INVENTORY_PATH")
    require([r["id"] for r in rows if r["status"] == "denied"] == ["OUT-004"], "DENIAL_BINDING")
    for item in review["support"]:
        require(hashlib.sha256(read(item["path"])).hexdigest() == item["sha256"],
                "REVIEW_SUPPORT_HASH " + item["path"])
    # Historical records stay intact. Only explicitly reviewed source changes
    # may use a separately pinned current hash and the same named witness.
    overlay = json.loads(read("config/first-client-output-revalidation.json"))
    require(overlay.get("version") == 1, "REVALIDATION_VERSION")
    overrides = {r["id"]: r for r in overlay["overrides"]}
    require(len(overrides) == len(overlay["overrides"]), "DUPLICATE_REVALIDATION")
    used = set()
    for row in rows:
        key, test = row["id"], row["test"]
        require(re.fullmatch(r"tests/(?:[A-Za-z0-9._-]+/)*[A-Za-z0-9._-]+\.test\.(?:mjs|cjs)", test["path"]),
                "REVIEW_TEST_PATH " + key)
        require(row["status"] in ("bounded", "denied") and row["behavior"] and row["remaining"],
                "REVIEW_SCOPE " + key)
        digest = row["sha256"]
        if key in overrides:
            override = overrides[key]
            require(override["path"] == row["path"] and override["historical_sha256"] == digest
                    and override["test"] == test and override["reason"]
                    and (re.fullmatch(r"[a-f0-9]{40}", override.get("source_change_commit") or "")
                         or override.get("source_change_commit") is None and override.get("change_reference")),
                    "REVALIDATION_SCOPE " + key)
            digest = override["current_sha256"]
            used.add(key)
        for path, expected in ((row["path"], digest), (test["path"], test["sha256"])):
            require(hashlib.sha256(read(path)).hexdigest() == expected, "REVIEW_HASH " + key + " " + path)
        source = read(test["path"]).decode("utf-8")
        require(test["name"] and test["name"] in source and test["witness"] and test["witness"] in source,
                "REVIEW_TEST_BINDING " + key)
    require(used == set(overrides), "UNUSED_REVALIDATION")
    current = overlay.get("new_routes", [])
    require(isinstance(current, list) and len({r["id"] for r in current}) == len(current)
            and not ({r["id"] for r in current} & {r["id"] for r in rows}), "CURRENT_ROUTE_IDS")
    for row in current:
        require(row["visibility"] in ("private-only", "loopback-only-private", "redacted-read-only")
                and hashlib.sha256(read(row["path"])).hexdigest() == row["sha256"]
                and hashlib.sha256(read(row["test"]["path"])).hexdigest() == row["test"]["sha256"]
                and row["test"]["name"] in read(row["test"]["path"]).decode("utf-8"),
                "CURRENT_ROUTE_CHANGED " + row["id"])
    print(f"INDEPENDENT_LEGACY_OUTPUT_LINKS {len(routes)} routes; {len(additional)} additional paths")


if __name__ == "__main__":
    main()
