import test from 'node:test';
import assert from 'node:assert/strict';
import {assertPassivePdfNames,inspectClientPdfStructure} from '../lib/client-pdf-structure.mjs';

// Build a valid classic-xref PDF without relying on a renderer's random bytes.
function document({catalog='',extra=[],stream='BT /F1 12 Tf (QA) Tj ET\n'}={}){
 const objects=['<< /Type /Catalog /Pages 2 0 R '+catalog+' >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'endstream',...extra];
 let pdf='%PDF-1.4\n',offsets=[0];
 for(const [i,obj] of objects.entries()){
  offsets.push(Buffer.byteLength(pdf));pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';
 }
 const xref=Buffer.byteLength(pdf);
 pdf+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n';
 for(const offset of offsets.slice(1))pdf+=String(offset).padStart(10,'0')+' 00000 n \n';
 return Buffer.from(pdf+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
}

test('PDF name-like data in strings, comments and streams is passive',()=>{
 const bytes=document({catalog:'/Note (literal /AA and \\(nested /JS\\)) % /OpenAction\n',
  stream:'BT /F1 12 Tf (text /AA /JS /ObjStm) Tj ET\n% /Launch\n'});
 assert.equal(assertPassivePdfNames(bytes),undefined);
 assert.deepEqual(inspectClientPdfStructure(bytes).links,[]);
});

test('real names in nested and indirect objects remain prohibited',()=>{
 for(const [catalog,extra,reason] of [
  ['/A << /S /Launch /F (example) >>',[],'ACTIVE_ACTION'],
  ['/A 6 0 R',['<< /S /Java#53cript /J#53 (alert) >>'],'JAVASCRIPT'],
  ['/Nested [<< /A#41 << /S /GoTo /D [3 0 R /Fit] >> >>]',[],'ACTIVE_ACTION'],
  ['/Nested [<< /Type /Filespec /F (file) >>]',[],'EMBEDDED_FILES'],
  ['/Nested << /Type /Obj#53tm /Length 0 >>',[],'OBJECT_STREAM']
 ]){
  assert.throws(()=>assertPassivePdfNames(document({catalog,extra})),new RegExp('PDF_'+reason));
 }
});

test('parser failure and malformed documents fail closed',()=>{
 assert.throws(()=>assertPassivePdfNames(Buffer.from('%PDF-1.4\ninvalid')),/STRUCTURE_UNAVAILABLE/);
 const old=process.env.QA_PDF_PYTHON;
 try{
  process.env.QA_PDF_PYTHON='/nonexistent/qa-pdf-python';
  assert.throws(()=>assertPassivePdfNames(document()),/STRUCTURE_UNAVAILABLE/);
 }finally{
  if(old===undefined)delete process.env.QA_PDF_PYTHON;else process.env.QA_PDF_PYTHON=old;
 }
});
