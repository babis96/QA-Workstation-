#!/usr/bin/env python3
"""Compare private local CSV, XLSX or PDF content against explicit expectations."""
import argparse
import csv
import hashlib
import io
import json
import os
from pathlib import Path
import stat
import sys
import zipfile
import xml.etree.ElementTree as ET

MAX_BYTES = 10 * 1024 * 1024
NS = {"s": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


def require(ok, code="UQA_FILE_INVALID"):
    if not ok:
        raise ValueError(code)


def private_bytes(path, limit=MAX_BYTES):
    path = Path(path)
    require(path.is_absolute() and path.resolve() == path, "UQA_FILE_PRIVATE")
    fd = os.open(path, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0))
    with os.fdopen(fd, "rb") as stream:
        info = os.fstat(stream.fileno())
        require(stat.S_ISREG(info.st_mode) and info.st_size <= limit and
                (os.name == "nt" or (info.st_uid == os.getuid() and not info.st_mode & 0o077)),
                "UQA_FILE_PRIVATE")
        data = stream.read(limit + 1)
        require(len(data) <= limit, "UQA_FILE_LIMIT")
        return data


def xml(data):
    require(b"\x00" not in data and b"<!DOCTYPE" not in data.upper() and
            b"<!ENTITY" not in data.upper(), "UQA_FILE_XML")
    return ET.fromstring(data)


def xlsx(data, sheet):
    require(type(sheet) is int and 1 <= sheet <= 100, "UQA_FILE_SHEET")
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        entries = archive.infolist()
        require(len(entries) <= 500 and len({e.filename for e in entries}) == len(entries) and
                sum(e.file_size for e in entries) <= 30 * 1024 * 1024 and
                all(not e.flag_bits & 1 for e in entries), "UQA_FILE_ARCHIVE")
        names = {e.filename for e in entries}
        # Only the explicitly selected worksheet is read. No links or formulas are executed.
        require("xl/workbook.xml" in names and "xl/_rels/workbook.xml.rels" in names, "UQA_FILE_SHEET")
        sheets = xml(archive.read("xl/workbook.xml")).findall("s:sheets/s:sheet", NS)
        require(sheet <= len(sheets), "UQA_FILE_SHEET")
        rel_id = sheets[sheet - 1].get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id")
        relationships = xml(archive.read("xl/_rels/workbook.xml.rels"))
        matches = [r for r in relationships if r.get("Id") == rel_id and r.get("TargetMode") != "External"]
        require(len(matches) == 1, "UQA_FILE_SHEET")
        target = matches[0].get("Target", "")
        path = target[1:] if target.startswith("/") else "xl/" + target
        import re
        require(re.fullmatch(r"xl/worksheets/[A-Za-z0-9_-]+\.xml", path), "UQA_FILE_SHEET")
        require(path in names, "UQA_FILE_SHEET")
        shared = []
        if "xl/sharedStrings.xml" in names:
            shared = ["".join(t.text or "" for t in item.findall(".//s:t", NS))
                      for item in xml(archive.read("xl/sharedStrings.xml")).findall("s:si", NS)]
        root = xml(archive.read(path))
        rows = []
        for row in root.findall(".//s:sheetData/s:row", NS):
            cells = []
            for cell in row.findall("s:c", NS):
                require(len(cells) < 1000 and cell.find("s:f", NS) is None, "UQA_FILE_FORMULA")
                kind = cell.get("t", "n")
                value = cell.findtext("s:v", default="", namespaces=NS)
                if kind == "s":
                    index = int(value)
                    require(0 <= index < len(shared), "UQA_FILE_STRING")
                    value = shared[index]
                elif kind == "inlineStr":
                    value = "".join(t.text or "" for t in cell.findall(".//s:t", NS))
                else:
                    require(kind in ("n", "str", "b", "e"), "UQA_FILE_CELL")
                cells.append({"ref": cell.get("r"), "value": value})
            rows.append(cells)
            require(len(rows) <= 10000, "UQA_FILE_LIMIT")
        return rows


def decode(data, kind, options):
    if kind == "csv":
        require(set(options) == {"delimiter"} and options["delimiter"] in [",", ";", "\t"], "UQA_FILE_OPTIONS")
        reader = csv.reader(io.StringIO(data.decode("utf-8-sig"), newline=""),
                            delimiter=options["delimiter"], strict=True)
        rows = []
        for row in reader:
            require(len(row) <= 1000 and len(rows) < 10000, "UQA_FILE_LIMIT")
            rows.append(row)
        return rows
    if kind == "xlsx":
        require(set(options) == {"sheet"}, "UQA_FILE_OPTIONS")
        return xlsx(data, options["sheet"])
    if kind == "pdf":
        require(not options and data.startswith(b"%PDF-"), "UQA_FILE_PDF")
        try:
            from pypdf import PdfReader
        except ImportError:
            raise ValueError("UQA_FILE_PDF_READER_UNAVAILABLE") from None
        reader = PdfReader(io.BytesIO(data), strict=True)
        require(not reader.is_encrypted and len(reader.pages) <= 200, "UQA_FILE_PDF")
        return [page.extract_text() or "" for page in reader.pages]
    raise ValueError("UQA_FILE_TYPE")


def check(config):
    require(isinstance(config, dict) and set(config) == {"path", "kind", "options", "expected"},
            "UQA_FILE_CONFIG")
    data = private_bytes(config["path"])
    observed = decode(data, config["kind"], config["options"])
    def digest(value):
        return hashlib.sha256(json.dumps(value, ensure_ascii=False, sort_keys=True,
                                         separators=(",", ":")).encode()).hexdigest()
    return {"status": "PASS" if observed == config["expected"] else "FAIL",
            "kind": config["kind"], "observedDigest": digest(observed),
            "expectedDigest": digest(config["expected"])}


def main():
    if os.name == "posix":
        import resource
        resource.setrlimit(resource.RLIMIT_CPU, (5, 5))
        resource.setrlimit(resource.RLIMIT_AS, (256 * 1024 * 1024, 256 * 1024 * 1024))
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", required=True)
    args = parser.parse_args()
    try:
        config = json.loads(private_bytes(args.config, 65536))
        result = check(config)
        print(json.dumps(result))
        return 0 if result["status"] == "PASS" else 1
    except Exception as error:
        code = str(error)
        print(code if code.startswith("UQA_FILE_") and code.replace("_", "").isalnum()
              else "UQA_FILE_CHECK_FAILED", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
