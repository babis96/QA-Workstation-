'use strict';
const {createHash}=require('node:crypto');
const {isDeepStrictEqual}=require('node:util');
const {fixtureResultModel}=require('./fixture-result-model.cjs');
const {assertResultModel}=require('./qa-result-model.cjs');
const sha=value=>createHash('sha256').update(value).digest('hex');
const digest=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
const id=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(value);
const viewport=value=>value&&Object.keys(value).sort().join(',')==='height,width'&&
 [value.width,value.height].every(Number.isSafeInteger)&&value.width>=320&&value.width<=2560&&value.height>=480&&value.height<=1600;
const sameViewport=(a,b)=>a?.width===b?.width&&a?.height===b?.height;
const fail=()=>{throw Error('EVIDENCE_PROVENANCE_MISMATCH');};
// Reconstruct classifications independently of the fixture runner.
function verifyObservationCauses(row){
 const financial=new Set(['priceMinor','currency','precision','subtotalMinor','discountMinor',
  'shippingMinor','taxMinor','totalMinor']);
 const fields=new Set([...financial,'productTitle','sku','stock','orderCount','quantity']);
 if(!Number.isSafeInteger(row.visibleCount)||row.visibleCount<0||!Array.isArray(row.modelFindings)||
  !Array.isArray(row.causes))fail();
 const causes=[];
 if(row.visibleCount!==1)causes.push({outcomeKind:'runner-error',reason:'SELECTOR_UNRESOLVED'});
 const fingerprints=new Set();
 for(const f of row.modelFindings){
  if(!f||!fields.has(f.field)||!['ui','api'].includes(f.source)||typeof f.confirmed!=='boolean'||
   !digest(f.fingerprint)||fingerprints.has(f.fingerprint))fail();
  fingerprints.add(f.fingerprint);
  causes.push({outcomeKind:f.confirmed?'product-failure':'incomplete-data',
   reason:financial.has(f.field)?'FINANCIAL_FIELD_MISMATCH':'BUSINESS_FIELD_MISMATCH',
   field:f.field,source:f.source,confirmed:f.confirmed,fingerprint:f.fingerprint});
 }
 const primary=causes.find(c=>c.outcomeKind==='product-failure')||
  causes.find(c=>c.outcomeKind==='incomplete-data')||causes[0]||
  {outcomeKind:'passed',reason:'EXPECTED_OBSERVATIONS'};
 const wanted=row.status==='unexpected'?(row.modelFindings.length?[...fingerprints]:['selector']):[];
 if(!isDeepStrictEqual(row.causes,causes)||row.outcomeKind!==primary.outcomeKind||
  row.reason!==primary.reason||!isDeepStrictEqual(row.fingerprints,wanted))fail();
}

// Verify the exported bytes against their recorded capture identity. Approval
// of the receipt digest remains a separate requirement for publication.
function verifyEvidenceProvenance(manifest,read,canonicalScopeDigest){
 if(manifest.synthetic!==true){
  // No non-synthetic screenshot provenance adapter has been approved.
  // Never downgrade a screenshot package by removing its synthetic marker.
  if(['evidenceProvenanceVersion','captureProvenance','signedEvidencePolicy','signedCaptureReceipts','signedPackageReceipt']
   .some(key=>Object.hasOwn(manifest,key))||
   (Object.hasOwn(manifest,'evidenceFiles')&&
    (!Array.isArray(manifest.evidenceFiles)||manifest.evidenceFiles.length)))fail();
  return;
 }
 if(Object.hasOwn(manifest,'signedPackageReceipt')&&manifest.signedEvidencePolicy!=='ed25519-v2')fail();
 const {scope,caseDigest,targetDigest,site,scopeRevision,scopeDigest,outcomes,
  captureProvenance,evidenceFiles,viewports}=manifest;
 if(![1,2].includes(manifest.evidenceProvenanceVersion)||!scope||
  Object.keys(scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>id(scope[k]))||
  !digest(caseDigest)||!digest(targetDigest)||typeof site!=='string'||
  !/^[a-zA-Z0-9 _-]{1,60}$/.test(site)||
  scopeRevision!==canonicalScopeDigest({scope,caseDigest,targetDigest})||
  scopeDigest!==canonicalScopeDigest({scope,site,caseDigest,targetDigest})||
  !Array.isArray(viewports)||!viewports.length||viewports.length>5||!viewports.every(viewport)||
  new Set(viewports.map(v=>v.width+'x'+v.height)).size!==viewports.length||
  !Array.isArray(outcomes)||!Array.isArray(manifest.results)||!manifest.reportSummary||
  !Array.isArray(captureProvenance)||!Array.isArray(evidenceFiles))fail();
 if(!manifest.resultModel||!Array.isArray(manifest.plannerCases))fail();
 try{
  assertResultModel(manifest.resultModel);
  const rebuilt=fixtureResultModel({scopeRevision,plannedCases:manifest.plannedCases,
   businessCases:manifest.businessCases,plannerCases:manifest.plannerCases,viewports,results:outcomes});
  if(rebuilt.digest!==manifest.resultModel.digest)fail();
 }catch{fail();}
 const expected=new Map(),identities=new Set(),cases=new Set();
 for(const row of outcomes){
  if(!row||!id(row.id)||!['chromium','firefox','webkit'].includes(row.engine)||
   !viewport(row.viewport)||!viewports.some(v=>sameViewport(v,row.viewport))||
   typeof row.identity!=='string'||identities.has(row.identity)||
   !['expected','unexpected'].includes(row.status)||!Array.isArray(row.fingerprints))fail();
  if(manifest.evidenceProvenanceVersion===2)verifyObservationCauses(row);
  const profile=viewports.length===1&&row.viewport.width===1280&&row.viewport.height===720?
   row.engine:row.engine+'@'+row.viewport.width+'x'+row.viewport.height;
  if(row.identity!==profile+':'+row.id)fail();
  identities.add(row.identity);cases.add(row.id);
  if(row.status==='expected'){
   if(row.findingId!==null||row.fingerprints.length)fail();
   continue;
  }
  if(!digest(row.findingId)||!row.fingerprints.length)fail();
  for(const fingerprint of row.fingerprints){
   if(!digest(fingerprint)&&fingerprint!=='selector')fail();
   const findingId=sha(JSON.stringify([row.findingId,fingerprint]));
   if(expected.has(findingId))fail();
   expected.set(findingId,row);
  }
 }
 const summary=manifest.reportSummary;
 const counts={expected:0,unexpected:0,skipped:0};
 for(const row of outcomes)counts[row.status]++;
 if(summary.total!==outcomes.length||summary.completed!==outcomes.length||
  !summary.counts||!Object.keys(counts).every(k=>summary.counts[k]===counts[k])||
  manifest.results.length!==outcomes.length)fail();
 const summaries=new Map();
 for(const row of manifest.results){
  if(!row||summaries.has(row.identity))fail();
  summaries.set(row.identity,row);
 }
 for(const row of outcomes){
  const result=summaries.get(row.identity);
  if(!result||result.id!==row.id||result.engine!==row.engine||result.status!==row.status||
   !sameViewport(result.viewport,row.viewport))fail();
 }
 if(!identities.size||cases.size>10||identities.size!==cases.size*3*viewports.length||
  captureProvenance.length!==expected.size)fail();
 const files=new Set(),seen=new Set();
 for(const capture of captureProvenance){
  const row=expected.get(capture?.findingId);
  if(!row||seen.has(capture.findingId)||!capture.scope||
   !['tenantId','orderId','runId'].every(k=>capture.scope[k]===scope[k])||
   capture.scopeRevision!==scopeRevision||capture.caseId!==row.id||capture.engine!==row.engine||
   !sameViewport(capture.viewport,row.viewport)||capture.maskPolicy!=='fixture-private-fields-v1'||
   typeof capture.capturedAt!=='string'||!Number.isFinite(Date.parse(capture.capturedAt))||
   !digest(capture.sha256)||!Number.isSafeInteger(capture.size)||capture.size<8||capture.size>50000000)fail();
  seen.add(capture.findingId);
  const name='evidence-'+capture.sha256+'.png';
  if(!evidenceFiles.includes(name))fail();
  const bytes=read(name);
  if(bytes.length!==capture.size||sha(bytes)!==capture.sha256||
   !bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))fail();
  files.add(name);
 }
 if(new Set(evidenceFiles).size!==evidenceFiles.length||files.size!==evidenceFiles.length||
  evidenceFiles.some(name=>!files.has(name)))fail();
}
module.exports={verifyEvidenceProvenance};
