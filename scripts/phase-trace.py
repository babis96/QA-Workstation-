"""Read a private Playwright archive on stdin. Only aggregate event counts leave."""
import collections
import io
import json
import sys
import zipfile

MAX_INPUT = 50_000_000
MAX_EXPANDED = 64_000_000
EVENTS = {"before", "after", "event", "resource-snapshot", "frame-snapshot", "console", "log"}


def summarize(data):
    if len(data) > MAX_INPUT:
        raise ValueError("invalid trace")
    counts = collections.Counter()
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        entries = archive.infolist()
        if (not entries or len(entries) > 1000 or
                len({entry.filename for entry in entries}) != len(entries) or
                sum(entry.file_size for entry in entries) > MAX_EXPANDED):
            raise ValueError("invalid trace")
        streams = [entry for entry in entries if entry.filename.endswith((".trace", ".network"))]
        if not streams or len(streams) > 100:
            raise ValueError("invalid trace")
        for entry in streams:
            with archive.open(entry) as stream:
                for line in stream:
                    if len(line) > 4_000_000:
                        raise ValueError("invalid trace")
                    event = json.loads(line)
                    if not isinstance(event, dict) or not isinstance(event.get("type"), str):
                        raise ValueError("invalid trace")
                    name = event["type"]
                    counts[name if name in EVENTS else "other"] += 1
    if not counts:
        raise ValueError("empty trace")
    return dict(counts)


if __name__ == "__main__":
    try:
        result = summarize(sys.stdin.buffer.read(MAX_INPUT + 1))
        print(json.dumps(result, sort_keys=True))
    except Exception:
        # Archive names, event bodies and parser errors can contain private data.
        print("TRACE_REVIEW_REQUIRED", file=sys.stderr)
        sys.exit(2)
