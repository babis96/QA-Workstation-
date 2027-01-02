#!/usr/bin/env python3
"""Build and verify a deterministic, allowlisted QA Workstation offline archive."""
import argparse
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import stat
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SCHEMA = "uqa-offline-package/1"
VERIFY_SCHEMA = "uqa-offline-package-verification/1"
SCRIPTS = ["uqa-workspace.mjs", "uqa-rehearse.mjs", "uqa-readiness.mjs",
           "uqa-data-check.mjs", "uqa-engine-check.mjs", "uqa-file-check.py", "uqa-html-source.py", "uqa-native-check.mjs", "uqa-studio-record.mjs"]
MARKET = "docs/universal-qa/market/italy-public-research-20270101.json"
EXTRAS = ["scripts/uqa-package.py", "docs/universal-qa/OFFLINE-RELEASE.md",
          "docs/universal-qa/LOCAL-READINESS.md", "docs/universal-qa/WORKSPACE.md", "docs/universal-qa/MANAGED-ENGAGEMENT.md",
          "docs/universal-qa/WEB-API-SAAS-EXTENSIONS.md"]
EXTENSIONS = {".mjs", ".cjs", ".js", ".css", ".html", ".json"}
LIMIT = 32 * 1024 * 1024
PACKAGE_JSON = {
    "name": "qa-workstation-offline", "version": "2.0.0", "private": True,
    "type": "module", "engines": {"node": ">=24"},
    "dependencies": {"axe-core": "4.14.1", "playwright": "1.66.1"},
}
README = """# QA Workstation 2.0 offline toolkit

Requires Node.js 24 and Python 3. Read docs/universal-qa/OFFLINE-RELEASE.md.
Verify with python3 scripts/uqa-package.py --verify ARCHIVE.zip.
Run node scripts/uqa-rehearse.mjs --mode core for synthetic local checks.
Browser checks require Playwright, the selected browser engines and axe-core. No customer is contacted.
"""

def require(value, message="UQA_PACKAGE_INVALID"):
    if not value:
        raise ValueError(message)

def sha(data):
    return hashlib.sha256(data).hexdigest()

def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")).encode()

def safe_name(name):
    return (isinstance(name, str) and len(name) <= 200 and
            bool(re.fullmatch(r"[a-zA-Z0-9_./-]+", name)) and
            not name.startswith("/") and
            all(p not in ("", ".", "..") for p in name.split("/")))

def runtime_paths(names, read):
    deps = json.loads(read("lib/universal-qa/runtime-dependencies.json"))
    require(isinstance(deps, list) and all(isinstance(p, str) and
        re.fullmatch(r"lib/[a-z0-9-]+\.(mjs|cjs)", p) for p in deps))
    universal = [n for n in names if n.startswith("lib/universal-qa/") and
                 "/" not in n[len("lib/universal-qa/"):] and PurePosixPath(n).suffix in EXTENSIONS]
    paths = universal + deps + ["scripts/" + n for n in SCRIPTS] + [MARKET]
    require(len(paths) == len(set(paths)) and all(p in names for p in paths))
    return sorted(paths)

def runtime_digest(paths, read):
    return sha(compact([{"path": p, "sha256": sha(read(p))} for p in paths]))

def source(name):
    require(safe_name(name))
    p = ROOT / name
    require(p.is_file() and p.resolve() == p and p.stat().st_size <= LIMIT, "UQA_PACKAGE_SOURCE")
    return p.read_bytes()

def build(output):
    universal = ["lib/universal-qa/" + p.name for p in (ROOT / "lib/universal-qa").iterdir()
                 if p.is_file() and p.suffix in EXTENSIONS]
    deps = json.loads(source("lib/universal-qa/runtime-dependencies.json"))
    require(isinstance(deps, list))
    paths = set(universal + deps + ["scripts/" + n for n in SCRIPTS] + [MARKET] + EXTRAS)
    runtime = runtime_paths(paths, source)
    require(set(deps) <= paths and all(safe_name(p) for p in paths))
    files = {p: source(p) for p in sorted(paths)}
    files["package.json"] = json.dumps(PACKAGE_JSON, indent=2).encode() + b"\n"
    files["README.md"] = README.encode()
    manifest = {"schema": SCHEMA, "runtimeDigest": runtime_digest(runtime, files.__getitem__),
                "runtimePaths": runtime,
                "files": {p: sha(b) for p, b in sorted(files.items())}}
    files["PACKAGE-MANIFEST.json"] = compact(manifest) + b"\n"
    files["SHA256SUMS"] = "".join(sha(b) + "  " + p + "\n"
                                  for p, b in sorted(files.items())).encode()
    require(sum(map(len, files.values())) <= LIMIT)
    fd = os.open(output, os.O_WRONLY | os.O_CREAT | os.O_EXCL | getattr(os, "O_NOFOLLOW", 0), 0o600)
    try:
        with os.fdopen(fd, "wb") as stream, zipfile.ZipFile(stream, "w", compression=zipfile.ZIP_STORED) as archive:
            for name, data in sorted(files.items()):
                entry = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
                entry.create_system = 3
                entry.external_attr = (stat.S_IFREG | 0o644) << 16
                archive.writestr(entry, data)
        return verify(output)
    except BaseException:
        os.unlink(output)
        raise

def verify(path):
    require(Path(path).is_file() and Path(path).stat().st_size <= LIMIT + 1024 * 1024)
    with zipfile.ZipFile(path) as archive:
        entries = archive.infolist()
        names = [e.filename for e in entries]
        require(0 < len(names) <= 2000 and len(set(names)) == len(names))
        require(all(safe_name(n) for n in names))
        require(all(not e.is_dir() and not (e.flag_bits & 1) and
                    stat.S_IFMT(e.external_attr >> 16) in (0, stat.S_IFREG) for e in entries))
        require(sum(e.file_size for e in entries) <= LIMIT)
        require({"SHA256SUMS", "PACKAGE-MANIFEST.json", "README.md", "package.json",
                 *EXTRAS, *("scripts/" + n for n in SCRIPTS)} <= set(names))
        files = {n: archive.read(n) for n in names}
    sums = {}
    for line in files["SHA256SUMS"].decode("utf-8").splitlines():
        match = re.fullmatch(r"([0-9a-f]{64})  (.+)", line)
        require(match and safe_name(match[2]) and match[2] not in sums)
        sums[match[2]] = match[1]
    require(set(sums) == set(files) - {"SHA256SUMS"})
    require(all(sha(files[p]) == h for p, h in sums.items()), "UQA_PACKAGE_HASH")
    manifest = json.loads(files["PACKAGE-MANIFEST.json"])
    require(manifest.get("schema") == SCHEMA)
    expected = {p: sha(b) for p, b in files.items() if p not in ("SHA256SUMS", "PACKAGE-MANIFEST.json")}
    require(manifest.get("files") == expected, "UQA_PACKAGE_MANIFEST")
    paths = runtime_paths(set(files), files.__getitem__)
    require(manifest.get("runtimePaths") == paths and
            manifest.get("runtimeDigest") == runtime_digest(paths, files.__getitem__), "UQA_PACKAGE_RUNTIME")
    allowed = set(paths) | set(EXTRAS) | {"README.md", "package.json", "SHA256SUMS", "PACKAGE-MANIFEST.json"}
    require(set(files) == allowed, "UQA_PACKAGE_ALLOWLIST")
    return {"schema": VERIFY_SCHEMA, "status": "PASS", "archiveSha256": sha(Path(path).read_bytes()),
            "runtimeDigest": manifest["runtimeDigest"], "fileCount": len(files)}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group(required=True)
    action.add_argument("--output", type=Path)
    action.add_argument("--verify", type=Path)
    args = parser.parse_args()
    try:
        result = build(args.output) if args.output else verify(args.verify)
        print(json.dumps(result, indent=2))
    except (OSError, ValueError, KeyError, TypeError, zipfile.BadZipFile, UnicodeError) as error:
        print(str(error) if str(error).startswith("UQA_PACKAGE_") else "UQA_PACKAGE_FAILED", file=sys.stderr)
        return 2
    return 0

if __name__ == "__main__":
    sys.exit(main())
