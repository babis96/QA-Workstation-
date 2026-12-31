"""Read-only, source-bound review packets for routed first-client requirements."""
import hashlib
import json
import re
import subprocess
from functools import lru_cache
from pathlib import Path

from lib.first_client_readiness import candidate_integrity, git, safe_bytes, sha

ORIGINAL_ID = re.compile(r"[A-Z][A-Z0-9]{0,20}-[0-9]{3,5}(?:-[0-9]{2})?\Z")


def canonical_digest(value):
    raw = json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(",", ":")).encode()
    return hashlib.sha256(raw).hexdigest()


def build_packets(root, ids=None):
    """Report evidence and unresolved acceptance without signing or changing tasks."""
    root = Path(root).resolve()
    head = git(root, "rev-parse", "HEAD").decode().strip()
    tree = git(root, "rev-parse", "HEAD^{tree}").decode().strip()
    clean = not git(root, "status", "--porcelain", "--untracked-files=normal").strip()
    tracked = set(git(root, "ls-files", "-z").decode().split("\0"))

    def read(name):
        target = root / name
        if name not in tracked or target.is_symlink() or target.resolve() != target:
            raise ValueError("UNSAFE_PACKET_PATH")
        return target.read_bytes()

    route = json.loads(read("config/first-client-completion.json"))["mapping"]
    mapping = {row["id"]: row for row in route}
    if len(mapping) != len(route) or any(not ORIGINAL_ID.fullmatch(i) for i in mapping):
        raise ValueError("INVALID_PACKET_MAPPING")
    chosen = sorted(mapping) if ids is None else list(ids)
    if not chosen or len(set(chosen)) != len(chosen) or any(
            not isinstance(i, str) or not ORIGINAL_ID.fullmatch(i) or i not in mapping for i in chosen):
        raise ValueError("INVALID_PACKET_IDS")

    @lru_cache(maxsize=None)
    def package(package_id):
        expected = {r["id"] for r in route if r["package"] == package_id}
        if package_id == "QA-0501":
            return {"valid": False, "reason": "AGGREGATE_BASELINE"}, {}, {}
        try:
            integrity = candidate_integrity(root, package_id, expected)
            if not integrity["valid"]:
                return integrity, {}, {}
            candidate = json.loads(safe_bytes(root, f".backlog/evidence/{package_id}-candidate.json"))
            artifacts = {a["path"]: a["sha256"] for a in candidate["artifacts"]}
            runs = {name: {"log": run["log_path"], "sha256": run["log_sha256"]}
                    for run in candidate["verification"] for name in run["names"]}
            coverage = {}
            for row in candidate["coverage"]:
                witnesses = []
                for item in row.get("evidence", []):
                    path, name = item["path"], item.get("namedCheck")
                    current = sha(safe_bytes(root, path))
                    source = sha(git(root, "show", f"{candidate['source_commit']}:{path}"))
                    if current != source or (path in artifacts and current != artifacts[path]):
                        raise ValueError("PACKET_WITNESS_CHANGED")
                    witnesses.append({"path": path, "sha256": current, "namedCheck": name,
                                      "run": runs.get(name) if name else None})
                coverage[row["id"]] = {"sourceCommit": candidate["source_commit"],
                    "disposition": row["disposition"], "remaining": row["remaining"], "witnesses": witnesses}
            return integrity, coverage, candidate
        except (ValueError, KeyError, TypeError, OSError, subprocess.SubprocessError):
            return {"valid": False, "reason": "PACKET_WITNESS_INVALID"}, {}, {}

    packets = []
    for ident in sorted(chosen):
        route_row = mapping[ident]
        package_id = route_row["package"]
        original = json.loads(read(f".backlog/tasks/{ident}.json"))
        native = json.loads(read(f".backlog/tasks/{package_id}.json"))
        if original.get("id") != ident or native.get("id") != package_id:
            raise ValueError("PACKET_TASK_MISMATCH")
        integrity, coverage, _ = package(package_id)
        evidence = coverage.get(ident)
        packets.append({"id": ident, "namespace": route_row["namespace"],
            "title": original["title"], "originalRevision": original["revision"],
            "originalStatus": original["status"],
            "acceptance": [{"id": a["id"], "statement": a["statement"]} for a in original["acceptance"]],
            "package": package_id, "packageStatus": native["status"], "packageRevision": native["revision"],
            "candidateIntegrity": integrity, "candidate": evidence,
            "semanticReview": "REQUIRED", "certifiedByThisPacket": False})
    if git(root, "rev-parse", "HEAD").decode().strip() != head:
        raise ValueError("PACKET_HEAD_CHANGED")
    clean = clean and not git(root, "status", "--porcelain", "--untracked-files=normal").strip()
    report = {"schema": "qa-first-client-review-packets-v1", "head": head, "tree": tree,
              "clean": clean, "packets": packets}
    return {**report, "packetSha256": canonical_digest(report)}
