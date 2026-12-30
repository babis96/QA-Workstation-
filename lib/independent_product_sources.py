"""Independently verify the source set and bytes used by product gate receipts."""
import hashlib
import json
import os
import re
import subprocess
from pathlib import Path

EXCLUDED = {".git", "node_modules", "artifacts", "test-results", "playwright-report", "__pycache__"}
SOURCE = re.compile(r"\.(?:mjs|cjs|js|ts|tsx|json|css|html|py|sh|php|htaccess|png|lock)$")
HEX64 = re.compile(r"[a-f0-9]{64}\Z")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def verify_source_rows(rows, root, tracked):
    require(isinstance(rows, list) and rows, "SOURCE_ROWS")
    supplied = {}
    for row in rows:
        require(isinstance(row, dict) and set(row) == {"path", "sha256"}, "SOURCE_ROW")
        name, digest = row["path"], row["sha256"]
        require(isinstance(name, str) and name and "\\" not in name and not name.startswith("/") and
                all(part not in {"", ".", ".."} for part in name.split("/")) and name not in supplied and
                isinstance(digest, str) and HEX64.fullmatch(digest), "SOURCE_PATH")
        supplied[name] = digest
    actual = {}
    for current, dirs, names in os.walk(root, followlinks=False):
        directory = Path(current)
        dirs[:] = [d for d in dirs if d not in EXCLUDED and not d.startswith(".qa-")]
        for name in dirs + names:
            if name in EXCLUDED or name.startswith(".qa-"):
                continue
            require(not (directory / name).is_symlink(), "SOURCE_SYMLINK")
        for name in names:
            if name in EXCLUDED or name.startswith(".qa-") or not SOURCE.search(name):
                continue
            file = directory / name
            require(file.is_file(), "SOURCE_NOT_FILE")
            rel = file.relative_to(root).as_posix()
            require(rel in tracked, "UNTRACKED_SOURCE " + rel)
            actual[rel] = sha(file.read_bytes())
    require(actual == supplied, "SOURCE_SET_OR_DIGEST_CHANGED")
    # Keep the JS traversal order after independently checking every path and byte.
    return sha(json.dumps(rows, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))


def source_anchor(root):
    code = ("import {sourceManifest} from './lib/phase-eh-gates.mjs';"
            "process.stdout.write(JSON.stringify(sourceManifest(process.cwd())))")
    rows = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", code], cwd=root, timeout=60))
    tracked = set(subprocess.check_output(["git", "ls-files", "-z"], cwd=root).decode("utf-8").split("\0"))
    return verify_source_rows(rows, root, tracked)
