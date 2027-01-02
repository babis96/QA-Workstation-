import importlib.util
import io
import json
import os
from pathlib import Path
import tempfile
import unittest
import zipfile

spec = importlib.util.spec_from_file_location("uqa_file_check", Path(__file__).resolve().parents[2] / "scripts/uqa-file-check.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class FileChecks(unittest.TestCase):
    def workbook(self, formula=False):
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w") as archive:
            archive.writestr("xl/workbook.xml", '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Data" sheetId="1" r:id="r1"/></sheets></workbook>')
            archive.writestr("xl/_rels/workbook.xml.rels", '<Relationships><Relationship Id="r1" Target="worksheets/sheet7.xml"/></Relationships>')
            formula_xml = "<f>1+1</f>" if formula else ""
            archive.writestr("xl/worksheets/sheet7.xml", '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row><c r="A1" t="inlineStr"><is><t>hello</t></is></c><c r="B1">' + formula_xml + '<v>12</v></c></row></sheetData></worksheet>')
        return buf.getvalue()

    def test_csv_and_private_comparison(self):
        with tempfile.TemporaryDirectory() as directory:
            p = Path(directory) / "data.csv"
            p.write_text('name,value\n"α,β",12\n', encoding="utf-8")
            p.chmod(0o600)
            result = module.check({"path": str(p), "kind": "csv", "options": {"delimiter": ","},
                                   "expected": [["name", "value"], ["α,β", "12"]]})
            self.assertEqual(result["status"], "PASS")
            self.assertNotIn("α", json.dumps(result))
            if os.name == "posix":
                p.chmod(0o644)
                with self.assertRaisesRegex(ValueError, "PRIVATE"):
                    module.private_bytes(p)

    def test_xlsx_resolves_sheet_order_and_blocks_formulas(self):
        self.assertEqual(module.xlsx(self.workbook(), 1),
                         [[{"ref": "A1", "value": "hello"}, {"ref": "B1", "value": "12"}]])
        with self.assertRaisesRegex(ValueError, "FORMULA"):
            module.xlsx(self.workbook(True), 1)
        with self.assertRaisesRegex(ValueError, "XML"):
            module.xml(b'<!DOCTYPE x [<!ENTITY x "x">]><x>&x;</x>')

    @unittest.skipUnless(importlib.util.find_spec("pypdf"), "pypdf unavailable")
    def test_pdf_text(self):
        from pypdf import PdfWriter
        writer, buf = PdfWriter(), io.BytesIO()
        writer.add_blank_page(width=100, height=100)
        writer.write(buf)
        self.assertEqual(module.decode(buf.getvalue(), "pdf", {}), [""])


if __name__ == "__main__":
    unittest.main()
