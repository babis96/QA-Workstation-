#!/usr/bin/env python3
"""Read pinned source rows and mandatory gate receipts independently."""
import argparse
import hashlib
import json
import os
import re
import stat
import subprocess
import sys
from collections import Counter
from contextlib import contextmanager
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from lib.executed_test_evidence import audit_bindings
from lib.independent_product_sources import source_anchor
ID = re.compile(r"(?:QBE|APQA|UEA|ECJA|RIE)-\d{3}\Z")
HEX = re.compile(r"[a-f0-9]{64}\Z")
PINNED_MANIFEST_COMMIT = "ead91e5fd182e96b58b082add2eb71a6798c7ec4"
PINNED_MANIFEST_SHA = "5a447511f3de0fb1a427eda8fc7d940769c6bd6e2c66ffd40674e50404538584"
SUITE = re.compile(r"(?:tests|scripts)/(?:[A-Za-z0-9._-]+/)*[A-Za-z0-9._-]+\.test\.(?:mjs|cjs)\Z")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def original(commit, path):
    require(re.fullmatch(r"[a-f0-9]{40}", commit) is not None, "INVALID_COMMIT")
    return subprocess.check_output(["git", "show", commit + ":" + path], cwd=ROOT, text=True, encoding="utf-8")


def columns(line):
    if not (line.startswith("|") and line.endswith("|")):
        return []
    return [x.strip() for x in line[1:-1].split("|")]


def verify_manifest_pin(current, pinned):
    require(sha(pinned) == PINNED_MANIFEST_SHA, "HISTORICAL_MANIFEST_HASH")
    require(current == pinned, "MANDATORY_MANIFEST_CHANGED")


def audit_manifest_pin():
    path = "config/product-mandatory-gates.json"
    pinned = original(PINNED_MANIFEST_COMMIT, path).encode("utf-8")
    verify_manifest_pin((ROOT / path).read_bytes(), pinned)

def summarize_scoped_export_reviews(actual, review):
    """Count scoped review bindings without treating them as output approval."""
    require(isinstance(review, dict) and review.get("version") == 1, "OUTPUT_REVIEW_VERSION")
    bindings, ids = {}, set()
    for group in ("routes", "additional", "support"):
        require(isinstance(review.get(group), list), "OUTPUT_REVIEW_GROUP " + group)
        for row in review[group]:
            require(isinstance(row, dict) and isinstance(row.get("path"), str) and
                    re.fullmatch(r"[a-f0-9]{64}", str(row.get("sha256", ""))),
                    "OUTPUT_REVIEW_BINDING")
            path = row["path"]
            require(path not in bindings, "OUTPUT_REVIEW_DUPLICATE " + path)
            if group != "support":
                require(isinstance(row.get("id"), str) and row["id"] not in ids and
                        row.get("status") in ("bounded", "denied") and
                        isinstance(row.get("test"), dict) and row["test"].get("name") and
                        row["test"].get("path"), "OUTPUT_REVIEW_TEST " + path)
                ids.add(row["id"])
            bindings[path] = (group, row["sha256"])
    counts = {"scopedReviewPaths": 0, "supportPaths": 0}
    missing = []
    for path, row in sorted(actual.items()):
        if path not in bindings:
            missing.append(path)
            continue
        group, digest = bindings[path]
        require(row["sha256"] == digest, "OUTPUT_REVIEW_HASH " + path)
        counts["supportPaths" if group == "support" else "scopedReviewPaths"] += 1
    require(not missing, "OUTPUT_REVIEW_UNMAPPED " + ",".join(missing))
    return counts


def audit_export_inventory(root=ROOT):
    """Independently verify the static writer inventory without certifying output."""
    current_register = root / "config/first-client-export-inventory.json"
    register = read_json(current_register if current_register.exists() else root / "config/phase-eh-export-register.json")
    require(isinstance(register, list), "EXPORT_REGISTER_TYPE")
    indexed = {}
    for row in register:
        require(isinstance(row, dict) and isinstance(row.get("path"), str) and
                row["path"] not in indexed, "EXPORT_DUPLICATE_OR_INVALID")
        indexed[row["path"]] = row
    actual = {}
    for current, dirs, names in os.walk(root, followlinks=False):
        directory = Path(current)
        at_root = directory == root
        dirs[:] = [d for d in dirs if d not in {".git", "node_modules", "artifacts"}
                   and (not at_root or d in {"scripts", "dashboard", "lib"})
                   and not (directory / d).is_symlink()]
        for name in names:
            file = directory / name
            if file.is_symlink() or file.suffix not in {".mjs", ".cjs"} or name.endswith((".test.mjs", ".test.cjs")):
                continue
            raw = file.read_bytes()
            source = raw.decode("utf-8")
            direct = re.search(r"writeFile|copyFile|createWriteStream|\.pdf\(|printToPDF", source)
            delegated = (("aster-private-output.mjs" in source and re.search(r"writeAsterOutput|writeAsterJson", source)) or
                         ("./private-export-transaction.mjs" in source and "publishPrivateBytes" in source) or
                         ("private-record-store.mjs" in source and re.search(r"writePrivateBytes|writePrivateJson", source)) or
                         (("lib/legacy-private-output.mjs" in source or "./legacy-private-output.mjs" in source) and re.search(r"writePrivateExport|writePrivateBundle|writePrivateReportPdfBundle", source)) or
                         ("legacy-gate-output.mjs" in source and "publishLegacyGateOutput" in source) or
                         ("private-client-reports.mjs" in source and "withPrivateClientReports" in source) or
                         ("private-artifact-files.mjs" in source and "writePrivateArtifact" in source) or
                         ("private-comparison-state.mjs" in source and "withPrivateComparisonState" in source) or
                         ("private-trace-summary.mjs" in source and "exportSignedTraceSummary" in source) or
                         ("signed-private-artifact.mjs" in source and "exportPrivateArtifact" in source))
            if not direct and not delegated:
                continue
            rel = file.relative_to(root).as_posix()
            signals = {
                "scope": bool(re.search(r"scope|tenantId|runKey", source, re.I)),
                "privacy": bool(re.search(r"scrub|redact|privacy|privatePath|assertPrivatePath", source, re.I)),
                "approval": bool(re.search(r"requireApproval|approveDelivery|PUBLISH_APPROVED", source, re.I)),
            }
            findings = []
            if not signals["scope"]:
                findings.append("SCOPE_BINDING_UNCONFIRMED")
            if not signals["privacy"]:
                findings.append("PRIVACY_REVIEW_REQUIRED")
            if not signals["approval"]:
                findings.append("APPROVAL_BINDING_UNCONFIRMED")
            guarded = rel in {"scripts/client-report.mjs", "lib/phase-eh-service.mjs"}
            actual[rel] = {"path": rel, "sha256": sha(raw), "assessment": "static", "signals": signals,
                           "findings": findings,
                           "disposition": "guarded-path-review" if guarded else "internal-review-required"}
    require(set(indexed) == set(actual), "EXPORT_INVENTORY_PATHS missing=" +
            ",".join(sorted(set(actual) - set(indexed))) + " extra=" +
            ",".join(sorted(set(indexed) - set(actual))))
    for path, row in actual.items():
        require(indexed[path] == row, "EXPORT_INVENTORY_ROW_" + path)
    guarded = sum(r["disposition"] == "guarded-path-review" for r in actual.values())
    review = read_json(root / "config/legacy-output-review.json")
    if current_register.exists():
        # A historical review never transfers to changed source. Require an
        # explicit disposition for every new or changed current writer.
        historical = {r["path"]: r for group in ("routes", "additional", "support") for r in review[group]}
        unchanged = {p: r for p, r in actual.items()
                     if p in historical and historical[p]["sha256"] == r["sha256"]}
        scoped = summarize_scoped_export_reviews(unchanged, review)
        overlay = read_json(root / "config/first-client-export-reviews.json")
        require(overlay.get("version") == 1 and isinstance(overlay.get("paths"), list),
                "CURRENT_EXPORT_REVIEW_VERSION")
        dispositions = {}
        pending = []
        scoped_candidates = []
        legacy_rows, overrides = None, {}
        current_ids = set()
        for item in overlay["paths"]:
            p = item.get("path")
            require(p in actual and p not in unchanged and p not in dispositions and
                    item.get("sha256") == actual[p]["sha256"] and
                    item.get("status") in ("review-required", "scoped-review") and
                    isinstance(item.get("reason"), str) and item["reason"].strip(),
                    "CURRENT_EXPORT_REVIEW_INVALID " + str(p))
            if item["status"] == "scoped-review":
                # This binds a proposed review to source and a named test.
                # It does not certify execution or authorize publication.
                test = item.get("test")
                require(isinstance(test, dict) and
                        re.fullmatch(r"tests/(?:[A-Za-z0-9._-]+/)*[A-Za-z0-9._-]+\.(?:test|node)\.(?:mjs|cjs)", str(test.get("path", ""))) and
                        ".." not in test["path"].split("/") and
                        isinstance(test.get("name"), str) and test["name"].strip() and
                        HEX.fullmatch(str(test.get("sha256", ""))), "CURRENT_EXPORT_TEST_INVALID " + str(p))
                file = root / test["path"]
                require(file.is_file() and not file.is_symlink() and file.resolve().is_relative_to(root.resolve()) and
                        sha(file.read_bytes()) == test["sha256"] and
                        test["name"] in file.read_text(encoding="utf-8"), "CURRENT_EXPORT_TEST_CHANGED " + str(p))
                if ("legacyId" in item or "executionWitness" in item) and legacy_rows is None:
                    revalidation = read_json(root / "config/first-client-output-revalidation.json")
                    overrides = {r["id"]: r["current_sha256"] for r in revalidation["overrides"]}
                    legacy_rows = {r["id"]: r for group in ("routes", "additional") for r in review[group]}
                    legacy_rows.update({r["id"]: r for r in revalidation["new_routes"]})
                if "legacyId" in item:
                    old = legacy_rows.get(item["legacyId"])
                    require(old is not None and old["path"] == p and old["test"] == test and
                            overrides.get(old["id"], old["sha256"]) == item["sha256"] and
                            "executionWitness" not in item, "CURRENT_EXPORT_LEGACY_BINDING " + str(p))
                if "executionWitness" in item:
                    ident, witness = item.get("reviewId"), item["executionWitness"]
                    require(isinstance(ident, str) and re.fullmatch(r"CURRENT-OUT-\d{3}", ident) and
                            ident not in current_ids and ident not in legacy_rows and
                            isinstance(witness, dict) and
                            (witness == {"kind": "entry"} or
                             (set(witness) == {"kind", "name"} and witness["kind"] == "function" and
                              isinstance(witness["name"], str) and
                              re.fullmatch(r"[A-Za-z_$][A-Za-z0-9_$]*", witness["name"]))),
                            "CURRENT_EXPORT_WITNESS_INVALID " + str(p))
                    current_ids.add(ident)
                scoped_candidates.append(p)
            else:
                pending.append(p)
            dispositions[p] = item
        require(set(dispositions) == set(actual) - set(unchanged), "CURRENT_EXPORT_REVIEW_INCOMPLETE")
        scoped["pendingPathReviews"] = sorted(pending)
        scoped["scopedReviewCandidates"] = sorted(scoped_candidates)
    else:
        scoped = summarize_scoped_export_reviews(actual, review)
    return {"candidates": len(actual), "guardedPathReviews": guarded,
            "remainingPathReviews": len(actual) - guarded, **scoped,
            "scope": "Scoped bindings do not establish production approval."}


def audit_sources():
    baseline = read_json(ROOT / "config/product-baseline.json")
    commit = baseline["candidate"]["commit"]
    trace = read_json(ROOT / "config/product-traceability.json")
    require(trace["sourceCommit"] == commit, "TRACE_COMMIT")
    backlog = original(commit, "PRODUCT_MASTER_BACKLOG.md").splitlines()
    design = original(commit, "design/QA_BUSINESS_ENGINE_MASTER_DESIGN.md").splitlines()
    source_rows = {}
    for number, line in enumerate(backlog, 1):
        c = columns(line)
        if len(c) == 8 and c[0].isdigit() and ID.fullmatch(c[1]):
            require(c[1] not in source_rows, "DUPLICATE_SOURCE_ID")
            source_rows[c[1]] = (number, c[1:])
    rows = trace["requirements"]
    require(len(source_rows) == len(rows) == len({r["id"] for r in rows}) == 200, "REQUIREMENT_COUNT")
    mapping_count = 0
    for row in rows:
        number, fields = source_rows[row["id"]]
        actual = [row[k] for k in ("id", "phase", "prerequisite", "deliverable", "reuseAnchor",
                                   "sourceDisposition", "historicalStatus")]
        require(row["backlogLine"] == number and actual == fields, "REQUIREMENT_SOURCE_" + row["id"])
        require(row["planningMappings"], "MISSING_MAPPING_" + row["id"])
        for mapping in row["planningMappings"]:
            c = columns(design[mapping["designLine"] - 1])
            require(c == [row["id"]] + mapping["columns"], "DESIGN_SOURCE_" + row["id"])
            mapping_count += 1
        task = read_json(ROOT / ".backlog/tasks" / (row["id"] + ".json"))
        require(task["id"] == row["id"], "TASK_ID_" + row["id"])
    catalog = json.loads(original(commit, "lib/ecja-catalog.json"))["cases"]
    tables = json.loads(original(commit, "lib/ecja-specifications.json"))["tables"]
    ids = ["ECJA-T%03d" % i for i in range(1, 122)]
    require([c["id"] for c in catalog] == ids and len(tables) == 6, "CATALOG_SOURCE")
    indexed = []
    for table in tables:
        require(len(table) == 121 and {r["id"] for r in table} == set(ids), "SPEC_IDS")
        indexed.append({r["id"]: r["fields"] for r in table})
    require([c["id"] for c in trace["cases"]] == ids, "CATALOG_IDS")
    for row, source in zip(trace["cases"], catalog):
        require(row["title"] == source["title"] and row["executionStatus"] == "UNVERIFIED", "CATALOG_ROW_" + row["id"])
        require(row["specificationFields"] == [t[row["id"]] for t in indexed], "SPEC_ROW_" + row["id"])
    roadmap = (ROOT / "docs/QA-Product-Roadmap.md").read_text(encoding="utf-8")
    fixes = re.findall(r"^- \[ \] \*\*(FIX-\d{3}-\d{2})\*\*\s*(.*)$", roadmap, re.M)
    checkpoint_rows = read_json(ROOT / "config/product-checkpoints.json")["checkpoints"]
    require(len(fixes) == len(dict(fixes)) == len(checkpoint_rows) == 92, "FIX_COUNT")
    require([(r["id"], r["description"]) for r in checkpoint_rows] == fixes, "FIX_SOURCE")
    for key, _ in fixes:
        require(read_json(ROOT / ".backlog/tasks" / (key + ".json"))["id"] == key, "TASK_ID_" + key)
    return {"requirements": len(rows), "planningMappings": mapping_count, "catalogRows": len(catalog),
            "specificationRows": sum(map(len, tables)), "checkpoints": len(fixes),
            "exportInventory": audit_export_inventory()}


def verify_tap(text, required):
    require(required and len(required) == len(set(required)), "REQUIRED_NAMES")
    lines = text.splitlines()
    require(text.endswith("\n") and lines and lines[0] == "TAP version 13", "TAP_HEADER")
    plans = [(i, int(m.group(1))) for i, line in enumerate(lines) if (m := re.fullmatch(r"1\.\.(\d+)\s*", line))]
    require(len(plans) == 1 and plans[0][1] == len(required), "TAP_PLAN")
    plan = plans[0][0]
    results = []
    for i, line in enumerate(lines):
        m = re.fullmatch(r"(ok|not ok) (\d+) - (.*)", line)
        if m:
            require(i < plan and m[1] == "ok" and not re.search(r"#\s*(SKIP|TODO)\b", m[3], re.I), "TAP_NONPASS")
            results.append((int(m[2]), m[3]))
    require([n for n, _ in results] == list(range(1, len(required) + 1)), "TAP_NUMBERS")
    names = [name for _, name in results]
    require(len(set(names)) == len(names) and set(names) == set(required), "TAP_NAMES")
    for label, count in (("tests", len(required)), ("pass", len(required)), ("fail", 0),
                         ("cancelled", 0), ("skipped", 0), ("todo", 0)):
        values = [(i, int(m[1])) for i, line in enumerate(lines)
                  if (m := re.fullmatch(r"# " + label + r" (\d+)\s*", line))]
        require(len(values) == 1 and values[0][0] > plan and values[0][1] == count, "TAP_SUMMARY_" + label)
    require(re.fullmatch(r"# duration_ms \d+(?:\.\d+)?\s*", lines[-1]) is not None, "TAP_TRAILER")
    return names


def order_evidence(tap):
    orders = []
    for line in tap.splitlines():
        if not line.startswith("# {"):
            continue
        try:
            row = json.loads(line[2:])
        except json.JSONDecodeError:
            continue
        if not all(k in row for k in ("scenario", "scope", "expected", "actual", "receipt", "printed")):
            continue
        require(HEX.fullmatch(row["receipt"]) and all(HEX.fullmatch(row["printed"].get(k, "")) for k in ("el", "en")),
                "ORDER_DIGEST")
        require(set(row["visual"]) == {"el", "en"}, "ORDER_VISUAL_LANGUAGES")
        for lang in ("el", "en"):
            visual = row["visual"][lang]
            require(type(visual["pages"]) is int and 1 <= visual["pages"] <= 100 and
                    type(visual["embeddedCaptures"]) is int and visual["embeddedCaptures"] >= 0 and
                    (not row["expected"]["findings"] or visual["embeddedCaptures"] > 0), "ORDER_VISUAL")
        require(sorted(r["engine"] for r in row["actual"]) == ["chromium", "firefox", "webkit"], "ORDER_BROWSERS")
        for actual in row["actual"]:
            require(actual["status"] == row["expected"]["status"] and
                    sorted(actual["findings"]) == sorted(row["expected"]["findings"]), "ORDER_EXPECTATION")
        orders.append(row)
    require(len(orders) == len({r["scenario"] for r in orders}) == 20, "ORDER_COUNT")
    require(len({r["scope"]["orderId"] for r in orders}) == 20 and len({r["receipt"] for r in orders}) == 20,
            "ORDER_IDENTITY")
    return orders


def verify_receipt_bytes(raw, expected):
    require(isinstance(expected, str) and HEX.fullmatch(expected), "RECEIPT_ANCHOR")
    require(sha(raw) == expected, "RECEIPT_HASH")
    return json.loads(raw)


def read_gate_file(directory, name):
    """Read a bounded private gate output without following links or replacements."""
    directory = Path(directory).absolute()
    require(re.fullmatch(r"(?:[0-9]{1,5}\.(?:tap|stderr)|receipt\.json)", name), "GATE_FILE_NAME")
    require(directory.resolve(strict=True) == directory, "GATE_DIRECTORY_LINK")

    def private(info):
        return (os.name != "posix" or
                (info.st_uid == os.getuid() and not info.st_mode & 0o077))

    def identity(info):
        return (info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)

    def windows_acl():
        if os.name != "nt":
            return
        code = ("const p=require('./lib/windows-private-path.cjs');"
                "p.assertWindowsPrivatePath(process.argv[1],'directory');"
                "p.assertWindowsPrivatePath(process.argv[2],'file');")
        result = subprocess.run(["node", "-e", code, str(directory), str(file)], cwd=ROOT,
                                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)
        require(result.returncode == 0, "GATE_FILE_PRIVATE")

    parent = directory.lstat()
    require(stat.S_ISDIR(parent.st_mode) and private(parent), "GATE_DIRECTORY_PRIVATE")
    file = directory / name
    before = file.lstat()
    require(stat.S_ISREG(before.st_mode) and before.st_nlink == 1 and private(before) and
            before.st_size <= 32 * 1024 * 1024, "GATE_FILE_PRIVATE")
    windows_acl()
    fd = os.open(file, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0) |
                 getattr(os, "O_BINARY", 0))
    with os.fdopen(fd, "rb") as stream:
        opened = os.fstat(stream.fileno())
        require(identity(opened) == identity(before) and opened.st_nlink == 1, "GATE_FILE_CHANGED")
        data = stream.read(32 * 1024 * 1024 + 1)
        after = os.fstat(stream.fileno())
    named, parent_after = file.lstat(), directory.lstat()
    require(len(data) == before.st_size and identity(after) == identity(before) == identity(named) and
            (parent.st_dev, parent.st_ino, parent.st_ctime_ns, parent.st_mode, parent.st_uid) ==
            (parent_after.st_dev, parent_after.st_ino, parent_after.st_ctime_ns,
             parent_after.st_mode, parent_after.st_uid) and private(parent_after), "GATE_FILE_CHANGED")
    windows_acl()
    return data


class GateBundle:
    def __init__(self, directory):
        self.directory = directory
        self.hashes = {}

    def read(self, name):
        data = read_gate_file(self.directory, name)
        digest = sha(data)
        require(self.hashes.setdefault(name, digest) == digest, "GATE_FILE_CHANGED " + name)
        return data

    def recheck(self):
        for name in list(self.hashes):
            self.read(name)


@contextmanager
def anchored_gate_bundle(directory, expected_source, expected_manifest, expected_receipt):
    require(HEX.fullmatch(expected_source) and HEX.fullmatch(expected_manifest) and
            HEX.fullmatch(expected_receipt), "EXPECTED_HASH")
    require(expected_manifest == PINNED_MANIFEST_SHA and source_anchor(ROOT) == expected_source,
            "GATE_SOURCE_CHANGED")
    require(sha((ROOT / "config/product-mandatory-gates.json").read_bytes()) == expected_manifest,
            "MANIFEST_HASH")
    bundle = GateBundle(directory)
    verify_receipt_bytes(bundle.read("receipt.json"), expected_receipt)
    yield bundle
    bundle.recheck()
    require(source_anchor(ROOT) == expected_source, "GATE_SOURCE_CHANGED")
    require(sha((ROOT / "config/product-mandatory-gates.json").read_bytes()) == expected_manifest,
            "MANIFEST_HASH")


def audit_gates(directory, expected_source, expected_manifest, expected_receipt):
    with anchored_gate_bundle(directory, expected_source, expected_manifest, expected_receipt) as bundle:
        return audit_gate_contents(bundle, expected_source, expected_manifest, expected_receipt)


def audit_gate_contents(bundle, expected_source, expected_manifest, expected_receipt):
    require(HEX.fullmatch(expected_source) and HEX.fullmatch(expected_manifest), "EXPECTED_HASH")
    raw = (ROOT / "config/product-mandatory-gates.json").read_bytes()
    require(sha(raw) == expected_manifest, "MANIFEST_HASH")
    manifest = json.loads(raw)
    receipt = verify_receipt_bytes(bundle.read("receipt.json"), expected_receipt)
    require(receipt["version"] == manifest["version"] and receipt["scope"] == manifest["scope"] and
            receipt["sourceSha"] == expected_source and receipt["manifestSha"] == expected_manifest, "GATE_RECEIPT")
    suites, reports = manifest["suites"], receipt["reports"]
    require(len(suites) == len(reports) > 0 and len({s["file"] for s in suites}) == len(suites), "SUITE_COUNT")
    total, orders = 0, []
    for index, (suite, report) in enumerate(zip(suites, reports)):
        file = suite["file"]
        require(SUITE.fullmatch(file) and ".." not in file.split("/") and (ROOT / file).is_file()
                and report["file"] == file, "SUITE_PATH")
        tap = bundle.read(str(index) + ".tap")
        stderr = bundle.read(str(index) + ".stderr")
        require(sha(tap) == report["tapSha256"] and sha(stderr) == report["stderrSha256"], "SUITE_HASH_" + file)
        names = verify_tap(tap.decode(), suite["requiredNames"])
        require(names == report["names"], "SUITE_NAMES_" + file)
        total += len(names)
        if file == "tests/phase-eh-browser.test.mjs":
            orders = order_evidence(tap.decode())
    require(len(orders) == 20, "MISSING_ORDER_EVIDENCE")
    return {"suites": len(suites), "namedTests": total, "orders": orders,
            "executedBindings": audit_bindings(ROOT, manifest, receipt)}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check-manifest-only", action="store_true")
    parser.add_argument("--check-export-inventory", action="store_true")
    parser.add_argument("--gate-dir", type=Path)
    parser.add_argument("--expected-source")
    parser.add_argument("--expected-manifest")
    parser.add_argument("--expected-receipt")
    args = parser.parse_args()
    audit_manifest_pin()
    if args.check_export_inventory:
        print("INDEPENDENT_EXPORT_INVENTORY " + json.dumps(audit_export_inventory(), sort_keys=True))
        return
    if args.check_manifest_only:
        print("PINNED_MANDATORY_MANIFEST_VERIFIED " + PINNED_MANIFEST_SHA)
        return
    require(args.gate_dir and args.expected_source and args.expected_manifest and args.expected_receipt, "MISSING_GATE_ARGUMENTS")
    sources = audit_sources()
    gates = audit_gates(args.gate_dir, args.expected_source, args.expected_manifest, args.expected_receipt)
    for order in gates.pop("orders"):
        print("ORDER_EVIDENCE " + json.dumps(order, ensure_ascii=False, sort_keys=True))
    print("INDEPENDENT_LOCAL_AUDIT " + json.dumps({"sources": sources, "gates": gates}, sort_keys=True))


if __name__ == "__main__":
    main()
