"""Verify the integrity of archived CI evidence against its Git source tree.

This verifies recorded bytes and identities. GitHub job provenance must be
checked in the linked run. The archive is not a release authorization.
"""
import argparse
import hashlib
import json
import re
import subprocess
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT = ROOT / "certifications/ci/PRODUCT-CI-f3ff59b.json"


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def hex_value(value, length):
    return isinstance(value, str) and re.fullmatch(r"[a-f0-9]{%d}" % length, value)


def safe_path(name):
    return (isinstance(name, str) and re.fullmatch(r"[A-Za-z0-9_./-]+", name) and
            all(part not in ("", ".", "..") for part in name.split("/")))


def validate_archive(archive, root=ROOT):
    require(archive.get("version") == 1 and archive.get("scope") == "local-execution-evidence-only",
            "ARCHIVE_SCOPE")
    ci = archive["independentSummary"]
    commit, tree, parent = (ci[k] for k in ("commit", "tree", "parent"))
    require(all(hex_value(x, 40) for x in (commit, tree, parent)), "ARCHIVE_IDENTITY")
    require(type(archive["runId"]) is int and archive["runId"] > 0 and
            all(type(v) is int and v > 0 for v in archive["jobs"].values()) and
            len(set(archive["jobs"].values())) == 4, "ARCHIVE_RUN")

    @lru_cache(maxsize=None)
    def git(*args):
        return subprocess.check_output(["git", "--no-replace-objects", *args], cwd=root)

    require(git("rev-parse", commit + "^{tree}").decode().strip() == tree and
            git("rev-parse", commit + "^").decode().strip() == parent, "ARCHIVE_TREE")
    git("merge-base", "--is-ancestor", commit, "HEAD")

    def source_file(name):
        require(safe_path(name), "ARCHIVE_PATH")
        return git("show", commit + ":" + name)

    def check_reports(reports, manifest):
        suites = {s["file"]: set(s["requiredNames"]) for s in manifest["suites"]}
        require(len(suites) == len(manifest["suites"]) and len(reports) == len(suites),
                "ARCHIVE_SUITE_COUNT")
        seen = set()
        for row in reports:
            name, names = row["file"], row["names"]
            require(name in suites and name not in seen and isinstance(names, list) and
                    len(names) == len(set(names)) and suites[name] == set(names) and
                    hex_value(row["tapSha256"], 64) and hex_value(row["stderrSha256"], 64),
                    "ARCHIVE_SUITE_NAMES")
            if "sourceSha256" in row:
                require(digest(source_file(name)) == row["sourceSha256"], "ARCHIVE_SUITE_SOURCE")
            seen.add(name)
        return sum(len(row["names"]) for row in reports)

    mandatory_bytes = source_file("config/product-mandatory-gates.json")
    scoped_bytes = source_file("config/product-scoped-gates.json")
    mandatory = archive["primaryMandatory"]
    require(mandatory["version"] == 1 and mandatory["manifestSha"] == ci["manifest"] == digest(mandatory_bytes) and
            mandatory["sourceSha"] == ci["source"], "ARCHIVE_MANDATORY_IDENTITY")
    mandatory_names = check_reports(mandatory["reports"], json.loads(mandatory_bytes))
    receipt = digest(json.dumps(mandatory, ensure_ascii=False, indent=2).encode())
    require(receipt == ci["primaryReceipt"] and hex_value(ci["independentReceipt"], 64) and
            ci["independentReceipt"] != receipt, "ARCHIVE_MANDATORY_RECEIPT")
    require(len(mandatory["reports"]) == ci["suites"] and mandatory_names == ci["namedTests"],
            "ARCHIVE_MANDATORY_COUNTS")

    for key in ("scopedPrimary", "scopedIndependent"):
        item = archive[key]
        report = item["report"]
        require(report["commit"] == commit and report["worktreeClean"] is True and
                report["manifestSha256"] == digest(scoped_bytes) and
                all(hex_value(row.get("sourceSha256"), 64) for row in report["reports"]) and
                digest(json.dumps(report, sort_keys=True).encode()) == item["receipt"],
                "ARCHIVE_SCOPED_RECEIPT")
        check_reports(report["reports"], json.loads(scoped_bytes))
    require(archive["scopedPrimary"]["receipt"] != archive["scopedIndependent"]["receipt"],
            "ARCHIVE_SCOPED_INDEPENDENCE")
    proof = json.loads(source_file("config/product-scoped-ci-proofs.json"))["outputProof"]["report"]
    output_hash = digest(json.dumps(proof, ensure_ascii=False, separators=(",", ":")).encode())
    require(archive["outputExecution"] == {"primary": output_hash, "independent": output_hash},
            "ARCHIVE_OUTPUT_RECEIPT")
    windows = archive["windowsPrivate"]
    require((windows["tests"], windows["passed"], windows["failed"], windows["skipped"]) == (1, 1, 0, 0),
            "ARCHIVE_WINDOWS_COUNTS")
    return {"commit": commit, "runId": archive["runId"], "mandatorySuites": ci["suites"],
            "mandatoryNames": mandatory_names, "scope": archive["scope"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", nargs="?", type=Path, default=DEFAULT)
    args = parser.parse_args()
    print(json.dumps(validate_archive(json.loads(args.archive.read_text())), sort_keys=True))


if __name__ == "__main__":
    main()
