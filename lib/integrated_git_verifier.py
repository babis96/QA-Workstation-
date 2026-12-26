"""Verify the exact Git objects in a pinned, single-parent integration.

The manifest digest must be supplied by a caller from a separately trusted
channel. Generating a manifest from the repository does not establish trust.
"""
import hashlib
import json
import re
import subprocess
from functools import lru_cache

OID = re.compile(r"[0-9a-f]{40}\Z")
SHA256 = re.compile(r"[0-9a-f]{64}\Z")
ZERO = "0" * 40


def checked_oid(value):
    if not isinstance(value, str) or not OID.fullmatch(value) or value == ZERO:
        raise ValueError("INVALID_GIT_OBJECT_ID")
    return value


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def object_digest(kind, data):
    header = (kind + " " + str(len(data)) + "\0").encode("ascii")
    return hashlib.sha1(header + data).hexdigest()


class Objects:
    def __init__(self, repo):
        self.repo = repo

    @lru_cache(maxsize=None)
    def read(self, kind, oid):
        checked_oid(oid)
        try:
            data = subprocess.check_output(
                ["git", "--no-replace-objects", "-C", str(self.repo),
                 "cat-file", kind, oid], stderr=subprocess.PIPE)
        except subprocess.CalledProcessError as exc:
            raise ValueError("GIT_OBJECT_UNAVAILABLE_" + oid) from exc
        if object_digest(kind, data) != oid:
            raise ValueError("GIT_OBJECT_HASH_MISMATCH_" + oid)
        return data

    def commit(self, oid):
        headers, separator, _ = self.read("commit", oid).partition(b"\n\n")
        if not separator:
            raise ValueError("INVALID_COMMIT_HEADERS")
        trees = [line[5:].decode("ascii") for line in headers.splitlines()
                 if line.startswith(b"tree ")]
        parents = [line[7:].decode("ascii") for line in headers.splitlines()
                   if line.startswith(b"parent ")]
        if len(trees) != 1:
            raise ValueError("INVALID_COMMIT_TREE")
        return checked_oid(trees[0]), [checked_oid(p) for p in parents]

    def tree(self, oid):
        data = self.read("tree", oid)
        entries = {}
        offset = 0
        while offset < len(data):
            space = data.find(b" ", offset)
            end = data.find(b"\0", space + 1)
            if space < offset or end < 0 or end + 21 > len(data):
                raise ValueError("INVALID_TREE_RECORD")
            mode = data[offset:space].decode("ascii")
            name = data[space + 1:end]
            if not name or b"/" in name or name in (b".", b"..") or name in entries:
                raise ValueError("INVALID_TREE_NAME")
            entries[name] = (mode, data[end + 1:end + 21].hex())
            offset = end + 21
        return entries

    def changes(self, old_tree, new_tree, prefix=b""):
        old = self.tree(old_tree) if old_tree else {}
        new = self.tree(new_tree) if new_tree else {}
        result = []
        for name in sorted(old.keys() | new.keys()):
            before, after = old.get(name), new.get(name)
            if before == after:
                continue
            path = prefix + name
            old_dir = before is not None and before[0] == "40000"
            new_dir = after is not None and after[0] == "40000"
            if old_dir or new_dir:
                if (before and not old_dir) or (after and not new_dir):
                    raise ValueError("UNSUPPORTED_TREE_TYPE_CHANGE")
                result.extend(self.changes(before[1] if before else None,
                                           after[1] if after else None,
                                           path + b"/"))
                continue
            for entry in (before, after):
                if entry and entry[0] not in ("100644", "100755"):
                    raise ValueError("UNSUPPORTED_FILE_MODE")
            def describe(entry):
                if entry is None:
                    return None
                mode, oid = entry
                return {"mode": mode, "oid": oid,
                        "sha256": sha256(self.read("blob", oid))}
            result.append({"path": path.decode("utf-8", errors="strict"),
                           "before": describe(before), "after": describe(after)})
        return result


def describe(repo, candidate):
    objects = Objects(repo)
    candidate = checked_oid(candidate)
    tree, parents = objects.commit(candidate)
    if len(parents) != 1:
        raise ValueError("CANDIDATE_REQUIRES_ONE_PARENT")
    parent = parents[0]
    parent_tree, _ = objects.commit(parent)
    files = objects.changes(parent_tree, tree)
    return {"schema": "integrated-git-manifest-v1",
            "candidate": {"commit": candidate, "tree": tree, "parent": parent,
                          "parentTree": parent_tree}, "files": files}


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("DUPLICATE_MANIFEST_KEY")
        result[key] = value
    return result


def verify(repo, manifest_bytes, expected_sha256, candidate=None):
    if not isinstance(expected_sha256, str) or not SHA256.fullmatch(expected_sha256):
        raise ValueError("INVALID_TRUSTED_MANIFEST_DIGEST")
    if sha256(manifest_bytes) != expected_sha256:
        raise ValueError("MANIFEST_DIGEST_MISMATCH")
    manifest = json.loads(manifest_bytes, object_pairs_hook=unique_object)
    if not isinstance(manifest, dict) or manifest.get("schema") != "integrated-git-manifest-v1":
        raise ValueError("INVALID_MANIFEST_SCHEMA")
    pinned = checked_oid(manifest["candidate"]["commit"])
    if candidate is not None and checked_oid(candidate) != pinned:
        raise ValueError("CANDIDATE_COMMIT_MISMATCH")
    if describe(repo, pinned) != manifest:
        raise ValueError("INTEGRATED_OBJECTS_MISMATCH")
    return {"commit": pinned, "tree": manifest["candidate"]["tree"],
            "parent": manifest["candidate"]["parent"], "changedFiles": len(manifest["files"]),
            "manifestSha256": expected_sha256}
