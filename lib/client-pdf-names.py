"""Inspect PDF object names with a strict, pinned parser. Never print PDF content."""
import io
import json
import logging
import sys

VERSION = "6.21.4"
MAX_BYTES = 50_000_000
JAVASCRIPT = {"JavaScript", "JS"}
EMBEDDED = {"EmbeddedFiles", "EmbeddedFile", "Filespec"}
ACTIVE = {"OpenAction", "AA", "Launch", "SubmitForm", "ImportData", "GoToR",
          "GoToE", "RichMedia", "XFA", "AcroForm"}


def inspect(data):
    import pypdf
    from pypdf.generic import ArrayObject, DictionaryObject, IndirectObject, NameObject

    if pypdf.__version__ != VERSION:
        return "UNAVAILABLE"

    class Warnings(logging.Handler):
        seen = False

        def emit(self, record):
            self.seen = True

    warnings = Warnings(level=logging.WARNING)
    logger = logging.getLogger("pypdf")
    logger.addHandler(warnings)
    logger.propagate = False
    try:
        reader = pypdf.PdfReader(io.BytesIO(data), strict=True)
        if reader.is_encrypted or "/Prev" in reader.trailer:
            return "DOCUMENT"
        if reader.xref_objStm:
            return "OBJECT_STREAM"
        names = set()
        visited = set()

        def visit(value, depth=0):
            if depth > 100 or len(visited) > 200_000:
                raise ValueError("LIMIT")
            if isinstance(value, NameObject):
                names.add(str(value)[1:])
            elif isinstance(value, IndirectObject):
                # Each xref entry is inspected separately. Do not follow cycles.
                return
            elif isinstance(value, (DictionaryObject, ArrayObject)):
                identity = id(value)
                if identity in visited:
                    return
                visited.add(identity)
                if isinstance(value, DictionaryObject):
                    for key, item in value.items():
                        visit(key, depth + 1)
                        visit(item, depth + 1)
                else:
                    for item in value:
                        visit(item, depth + 1)

        visit(reader.trailer)
        count = 0
        for generation, entries in reader.xref.items():
            for number in entries:
                if number == 0 or reader.xref_free_entry.get(generation, {}).get(number, False):
                    continue
                count += 1
                if count > 100_000:
                    raise ValueError("LIMIT")
                value = reader.get_object(IndirectObject(number, generation, reader))
                if value is None:
                    raise ValueError("MISSING_OBJECT")
                visit(value)
        if warnings.seen:
            return "STRUCTURE"
        if names & JAVASCRIPT:
            return "JAVASCRIPT"
        if names & EMBEDDED:
            return "EMBEDDED_FILES"
        if "ObjStm" in names:
            return "OBJECT_STREAM"
        if names & ACTIVE:
            return "ACTIVE_ACTION"
        return "PASS"
    finally:
        logger.removeHandler(warnings)


def main():
    if sys.argv[1:] == ["--check"]:
        import pypdf
        if pypdf.__version__ != VERSION:
            return 1
        print("pypdf " + VERSION)
        return 0
    # Bound parser allocations before reading potentially compressed PDF data.
    try:
        import resource
    except ImportError:
        resource = None
    if resource is not None:
        soft, hard = resource.getrlimit(resource.RLIMIT_AS)
        limit = 768 * 1024 * 1024
        if hard != resource.RLIM_INFINITY:
            limit = min(limit, hard)
        if soft != resource.RLIM_INFINITY:
            limit = min(limit, soft)
        resource.setrlimit(resource.RLIMIT_AS, (limit, hard))
    data = sys.stdin.buffer.read(MAX_BYTES + 1)
    if len(data) < 5 or len(data) > MAX_BYTES or not data.startswith(b"%PDF-"):
        reason = "STRUCTURE"
    else:
        try:
            reason = inspect(data)
        except Exception:
            reason = "STRUCTURE"
    print(json.dumps({"reason": reason}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
