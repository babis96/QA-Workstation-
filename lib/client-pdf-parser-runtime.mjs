import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

export const pdfParserScript=fileURLToPath(new URL('./client-pdf-names.py',import.meta.url));
export function pdfParserPython(){
 if(process.env.QA_PDF_PYTHON)return process.env.QA_PDF_PYTHON;
 const root=fileURLToPath(new URL('../.qa-pdf-venv/',import.meta.url));
 const local=path.join(root,process.platform==='win32'?'Scripts/python.exe':'bin/python');
 return fs.existsSync(local)?local:process.platform==='win32'?'python':'python3';
}
