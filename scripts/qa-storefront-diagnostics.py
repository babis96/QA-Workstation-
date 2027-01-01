#!/usr/bin/env python3
"""Print only bounded, non-sensitive storefront failure categories."""
import json
from pathlib import Path
import re
import sys

ENGINES = {"chromium", "firefox", "webkit"}
REASONS = {"BROWSER_UNAVAILABLE", "BACK_CONTEXT", "AXE_RULE",
           "STOREFRONT_NAVIGATION", "STOREFRONT_GUARD",
           "STOREFRONT_OBSERVATION_FAILED", "NETWORK_FAILURE"}


def summarize(report):
    if not isinstance(report, dict) or not isinstance(report.get("rows"), list):
        return {"error": "STOREFRONT_REPORT_UNAVAILABLE"}
    failures = []
    for row in report["rows"][:41]:
        if (not isinstance(row, dict) or not isinstance(row.get("id"), str)
                or not re.fullmatch(r"ECJA-T[0-9]{3}", row["id"])):
            continue
        projects = row.get("projects")
        if not isinstance(projects, list):
            continue
        for project in projects[:3]:
            if (not isinstance(project, dict) or not isinstance(project.get("engine"), str)
                    or project["engine"] not in ENGINES):
                continue
            status = project.get("status")
            if status not in ("failed", "blocked"):
                continue
            reason = project.get("reason")
            failures.append({"case": row["id"], "engine": project["engine"], "status": status,
                             "reason": reason if isinstance(reason, str) and reason in REASONS
                             else "CONTRACT_MISMATCH"})
    return {"failures": failures} if failures else {"error": "STOREFRONT_REPORT_UNAVAILABLE"}


def main():
    try:
        path = Path(sys.argv[1])
        if path.stat().st_size > 16_000_000:
            raise ValueError("report too large")
        report = json.loads(path.read_text(encoding="utf-8"))
    except (IndexError, OSError, ValueError):
        report = None
    print("ECJA_STOREFRONT_INCOMPLETE " + json.dumps(summarize(report), separators=(",", ":")),
          file=sys.stderr)


if __name__ == "__main__":
    main()
