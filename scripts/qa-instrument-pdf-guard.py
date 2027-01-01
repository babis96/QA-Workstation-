#!/usr/bin/env python3
"""CI diagnosis only. Add rejection metadata to a disposable checkout."""
from pathlib import Path
import sys

target = Path("lib/client-pdf-structure.mjs")
source = target.read_text()
needle = "  fail('ACTIVE_ACTION');"
if source.count(needle) != 1 or "diagnoseRejectedPdf" in source:
    sys.exit("UNEXPECTED_PDF_GUARD")
helper = r"""
function diagnoseRejectedPdf(bytes){
 const s=bytes.toString('latin1'),hits=[];
 const banned=new Set(['OpenAction','AA','Launch','SubmitForm','ImportData','GoToR','GoToE','RichMedia','XFA','AcroForm']);
 const delimiters='\\x00\\x09\\x0a\\x0c\\x0d\\x20()<>\\[\\]{}\\/%';
 function contextAt(position){
  let state='syntax',depth=0;
  for(let i=0;i<position;i++){
   const c=s[i],next=s[i+1];
   if(state==='literal'){
    if(c==='\\'){i++;if(s[i]==='\r'&&s[i+1]==='\n')i++;continue;}
    if(c==='(')depth++;
    if(c===')'&&--depth===0)state='syntax';
    continue;
   }
   if(state==='comment'){if(c==='\r'||c==='\n')state='syntax';continue;}
   if(state==='hex'){if(c==='>')state='syntax';continue;}
   if(c==='%'){state='comment';continue;}
   if(c==='('){state='literal';depth=1;continue;}
   if(c==='<'){if(next==='<'){i++;continue;}state='hex';continue;}
   if((c==='\r'||c==='\n')&&/^\r?\nstream\r?\n/.test(s.slice(i,i+12))){
    const start=s.indexOf('stream',i)+6,end=s.indexOf('endstream',start);
    if(end<0||position<end)return 'stream';
    i=end+8;
   }
  }
  return state;
 }
 for(const m of s.matchAll(new RegExp('/([^'+delimiters+']+)','g'))){
  const name=m[1].replace(/#([0-9a-f]{2})/gi,(_,hex)=>String.fromCharCode(parseInt(hex,16)));
  if(!banned.has(name))continue;
  const after=s.slice(m.index+m[0].length).trimStart();
  const kind=after.startsWith('<<')?'dictionary':/^\d+\s+\d+\s+R\b/.test(after)?'reference':
   after.startsWith('[')?'array':after.startsWith('(')?'literal':after.startsWith('<')?'hex':
   after.startsWith('/')?'name':/^\d/.test(after)?'number':'other';
  const object=s.slice(Math.max(0,s.lastIndexOf('endobj',m.index)),m.index);
  const type=/\/Type\s*\/Page\b/.test(object)?'page':/\/Type\s*\/Catalog\b/.test(object)?'catalog':
   /\/Type\s*\/Annot\b|\/Subtype\s*\/Link\b/.test(object)?'annotation':'other';
  hits.push({name,context:contextAt(m.index),after:kind,object:type});
 }
 console.error('PDF_DIAG '+JSON.stringify({bytes:bytes.length,hits}));
}
"""
source = source.replace("const fail=", helper + "\nconst fail=", 1)
source = source.replace(needle, "  {try{diagnoseRejectedPdf(bytes);}catch{}fail('ACTIVE_ACTION');}", 1)
target.write_text(source)
print("DIAGNOSTIC_INSTRUMENTATION_APPLIED")
