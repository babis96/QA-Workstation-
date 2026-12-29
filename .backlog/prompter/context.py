"""Read bounded excerpts of explicitly declared local inputs."""
import hashlib
from pathlib import Path, PurePosixPath
import re
from .compiler import reject_secrets

SENSITIVE = re.compile(r"(?i)(?:^|/)(?:\.env(?:\..*)?|.*\.(?:pem|key|p12|pfx)|"
                       r"credentials(?:\..*)?|secrets?(?:\..*)?|id_(?:rsa|ed25519)(?:\.pub)?)$")


def safe_path(value):
    if (not isinstance(value, str) or not value or "\\" in value
            or any(p in ("", ".", "..") for p in value.split("/"))
            or PurePosixPath(value).is_absolute() or SENSITIVE.search(value)):
        raise ValueError("CONTEXT_PATH_DENIED")
    return value


def select_excerpt(root, declared_inputs, path, start, end, revision, *, max_bytes=8192,
                   optional=False, priority=0, forbidden=()):
    path = safe_path(path)
    allowed = [safe_path(x["path"]) for x in declared_inputs]
    if not any(path == p or path.startswith(p + "/") for p in allowed):
        raise ValueError("CONTEXT_PATH_UNDECLARED")
    if not isinstance(revision, str) or not re.fullmatch(r"[a-f0-9]{40}", revision):
        raise ValueError("CONTEXT_REVISION_REQUIRED")
    if (type(start) is not int or type(end) is not int or start < 1 or end < start
            or end - start >= 100 or type(max_bytes) is not int or not 1 <= max_bytes <= 65536
            or type(optional) is not bool or type(priority) is not int):
        raise ValueError("CONTEXT_RANGE_INVALID")
    root = Path(root).resolve()
    file = root
    for part in path.split("/"):
        file = file / part
        if file.is_symlink():
            raise ValueError("CONTEXT_SYMLINK_DENIED")
    if not file.is_file() or not file.resolve().is_relative_to(root):
        raise ValueError("CONTEXT_FILE_MISSING")
    if file.stat().st_size > 2 * 1024 * 1024:
        raise ValueError("CONTEXT_FILE_TOO_LARGE")
    raw = file.read_bytes()
    lines = raw.decode("utf-8").splitlines(keepends=True)
    if end > len(lines):
        raise ValueError("CONTEXT_RANGE_MISSING")
    excerpt = "".join(lines[start-1:end])
    if len(excerpt.encode("utf-8")) > max_bytes:
        raise ValueError("CONTEXT_EXCERPT_TOO_LARGE")
    reject_secrets(excerpt, forbidden)
    return {"path": path, "revision": revision, "lines": [start, end],
            "file_sha256": hashlib.sha256(raw).hexdigest(), "text": excerpt,
            "optional": optional, "priority": priority}
