import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {checkPrintedResults} from './printed-result-check.mjs';
import {verifyPrintedCaptures} from './pdf-capture-check.mjs';
import {checkDeliveryVisual} from '../../lib/phase-eh-visual.mjs';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');

// Independent assertions against the delivered receipt, using the catalog's
// expected findings rather than the runner's classification functions.
export function checkScenarioOutcomes(scenario,outcomes){
 assert.ok(Array.isArray(outcomes));
 assert.deepEqual(outcomes.map(r=>r.engine).sort(),['chromium','firefox','webkit']);
 for(const row of outcomes){
  assert.equal(row.id,scenario.id);
  assert.equal(row.status,scenario.status,scenario.id+' '+row.engine);
  assert.ok(Array.isArray(row.modelFindings));
  assert.deepEqual(row.modelFindings.map(f=>f.source+':'+f.field).sort(),[...scenario.findings].sort(),
   scenario.id+' '+row.engine+' findings');
  assert.ok(row.modelFindings.every(f=>f.confirmed===true));
 }
}
export async function checkOrderReceipt({scenario,scope,directory,digest,executablePath}){
 const bytes=fs.readFileSync(path.join(directory,'receipt.json'));
 assert.equal(sha(bytes),digest,'Receipt digest');
 const receipt=JSON.parse(bytes);
 assert.equal(receipt.synthetic,true);
 assert.deepEqual(receipt.scope,scope);
 checkScenarioOutcomes(scenario,receipt.outcomes);
 assert.equal(receipt.captureProvenance.length,scenario.findings.length*3);
 assert.equal(new Set(receipt.captureProvenance.map(c=>c.findingId)).size,receipt.captureProvenance.length);
 const printed={},visual={};
 for(const lang of ['el','en']){
  const name='premium-'+lang+'.pdf',file=path.join(directory,name);
  const pdf=fs.readFileSync(file);
  assert.equal(sha(pdf),receipt.files[name],name+' digest');
  const text=execFileSync('pdftotext',['-layout',file,'-'],{encoding:'utf8',maxBuffer:24*1024*1024});
  checkPrintedResults(text,receipt.resultModel,lang);
  let pages;
  try{pages=checkDeliveryVisual(file,lang).pages;}
  catch(error){
   // Preserve only fixed diagnostic codes. PDF text and temporary paths stay private.
   const message=String(error.message||'');
   const known=['NOTO_FONT_MISSING','INVALID_PDF_CONTENT','INVALID_PDF_PAGES','RASTER_PAGE_COUNT',
    'INVALID_RASTER','INVALID_RASTER_SIZE','SPARSE_PAGE_','PRIVATE_RECORD_INVALID',
    'PRIVATE_ARTIFACT_INVALID','PDF_VISUAL_PAGES_INVALID'];
   const code=known.find(value=>message.includes(value))||'VISUAL_CHECK_FAILED';
   throw Error('ORDER_VISUAL '+scenario.id+' '+lang+' '+code);
  }
  const matches=await verifyPrintedCaptures({pdf:file,directory,provenance:receipt.captureProvenance,executablePath});
  assert.equal(matches.length,new Set(receipt.captureProvenance.map(c=>c.sha256)).size);
  visual[lang]={pages,embeddedCaptures:matches.length};
  printed[lang]=sha(pdf);
 }
 // Preserve the exact synthetic receipt bytes for independent evidence review.
 const record={scenario:scenario.id,scope,expected:{status:scenario.status,findings:scenario.findings},
  actual:receipt.outcomes.map(r=>({engine:r.engine,status:r.status,
   findings:r.modelFindings.map(f=>f.source+':'+f.field)})),receipt:digest,receiptGzip:gzipSync(bytes).toString('base64'),printed,visual};
 // An independent Python implementation checks the exact receipt bytes before
 // the record is emitted to the CI evidence stream.
 execFileSync('python3',[path.resolve('scripts/verify-order-receipt-records.py'),'--single-stdin'],{
  input:JSON.stringify(record),stdio:['pipe','pipe','pipe'],timeout:10000});
 return record;
}
