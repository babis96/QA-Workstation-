const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {fixtureResultModel}=require('../lib/fixture-result-model.cjs');
const {inspectPackage,canonicalScopeDigest}=require('../lib/qbe-delivery.cjs');
const sha=value=>createHash('sha256').update(value).digest('hex');
function fixture(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-provenance-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 const caseDigest='a'.repeat(64),targetDigest='b'.repeat(64),site='Fixture shop';
 const scopeRevision=canonicalScopeDigest({scope,caseDigest,targetDigest});
 const scopeDigest=canonicalScopeDigest({scope,site,caseDigest,targetDigest});
 const viewport={width:1280,height:720},findingId='c'.repeat(64),fingerprint='d'.repeat(64);
 const captureId=sha(JSON.stringify([findingId,fingerprint]));
 const image=Buffer.from('89504e470d0a1a0a010203','hex');
 const imageSha=sha(image),name='evidence-'+imageSha+'.png';
 const files={};
 for(const [file,bytes] of [['index.html',Buffer.from('dashboard')],['report.pdf',Buffer.from('pdf')],[name,image]]){
  fs.writeFileSync(path.join(dir,file),bytes);files[file]=sha(bytes);
 }
 const manifest={version:1,synthetic:true,evidenceProvenanceVersion:2,scope,scopeRevision,scopeDigest,
  caseDigest,targetDigest,site,viewports:[viewport],files,evidenceFiles:[name],
  outcomes:[{id:'cart',engine:'chromium',viewport,identity:'chromium:cart',status:'unexpected',
   findingId,fingerprints:[fingerprint]},
   ...['firefox','webkit'].map(engine=>({id:'cart',engine,viewport,identity:engine+':cart',
    status:'expected',findingId:null,fingerprints:[]}))],
  captureProvenance:[{scope,scopeRevision,caseId:'cart',engine:'chromium',viewport,
   findingId:captureId,maskPolicy:'fixture-private-fields-v1',capturedAt:new Date().toISOString(),
   sha256:imageSha,size:image.length}]};
 manifest.results=manifest.outcomes.map(({id,engine,viewport,identity,status})=>({id,engine,viewport,identity,status}));
 manifest.reportSummary={total:3,completed:3,counts:{expected:2,unexpected:1,skipped:0}};
 manifest.plannedCases=['cart'];manifest.businessCases=['cart'];manifest.plannerCases=[];
 for(const row of manifest.outcomes){
  row.apiStatus='passed';row.visibleCount=1;row.modelFindings=row.status==='unexpected'?[{field:'priceMinor',fingerprint,source:'ui',confirmed:true}]:[];
  row.reason=row.status==='unexpected'?'FINANCIAL_FIELD_MISMATCH':'EXPECTED_OBSERVATIONS';
  row.outcomeKind=row.status==='unexpected'?'product-failure':'passed';
  row.causes=row.modelFindings.map(f=>({outcomeKind:'product-failure',reason:'FINANCIAL_FIELD_MISMATCH',...f}));
 }
 manifest.resultModel=fixtureResultModel({scopeRevision,plannedCases:manifest.plannedCases,
  businessCases:manifest.businessCases,viewports:manifest.viewports,results:manifest.outcomes});
 const save=()=>fs.writeFileSync(path.join(dir,'receipt.json'),JSON.stringify(manifest));
 save();return {dir,manifest,save,name,image};
}
test('exported capture bytes are checked against finding scope and provenance',t=>{
 const {dir}=fixture(t);
 assert.match(inspectPackage(dir),/^[a-f0-9]{64}$/);
});
test('receipt scope identity fingerprint and capture metadata changes fail closed',t=>{
 const {dir,manifest,save}=fixture(t);
 const original=JSON.stringify(manifest);
 for(const mutate of [
  m=>m.scope.tenantId='other',m=>m.scopeRevision='0'.repeat(64),
  m=>m.outcomes[0].identity='firefox:cart',m=>m.outcomes[0].fingerprints[0]='0'.repeat(64),
  m=>m.captureProvenance[0].scope.orderId='other',m=>m.captureProvenance[0].engine='firefox',
  m=>m.captureProvenance[0].size++,m=>m.captureProvenance.push(m.captureProvenance[0]),
  m=>m.evidenceFiles=[],m=>m.outcomes.pop(),m=>m.reportSummary.counts.expected++,
  m=>m.results[0].status='expected',m=>m.results.pop(),m=>m.resultModel.counts.passed++,
  m=>m.plannedCases.push('missing'),m=>m.plannerCases.push({testId:'QCA-CART-001',status:'missing-oracle',missingPrerequisites:[],executionAuthorized:false}),m=>m.outcomes[0].apiStatus='failed',
  m=>m.outcomes[0].causes[0].reason='SELECTOR_UNRESOLVED',m=>m.outcomes[0].causes[0].field='stock',
  m=>m.outcomes[0].modelFindings[0].field='stock',m=>m.outcomes[0].outcomeKind='runner-error',
  m=>m.outcomes[0].causes[0].source='api',m=>m.outcomes[0].visibleCount=0,
  m=>delete m.evidenceProvenanceVersion,m=>delete m.synthetic,
  m=>{delete m.synthetic;delete m.evidenceProvenanceVersion;delete m.captureProvenance;},
  m=>{m.synthetic=false;delete m.evidenceProvenanceVersion;}
 ]){
  const copy=JSON.parse(original);mutate(copy);
  for(const key of Object.keys(manifest))delete manifest[key];
  Object.assign(manifest,copy);save();
  assert.throws(()=>inspectPackage(dir),/PROVENANCE|invalid_manifest/);
 }
});
test('replacing image and its file checksum cannot bypass capture provenance',t=>{
 const {dir,manifest,save,name,image}=fixture(t);
 const changed=Buffer.concat([image,Buffer.from('changed')]);
 const replacement='evidence-'+sha(changed)+'.png';
 fs.unlinkSync(path.join(dir,name));fs.writeFileSync(path.join(dir,replacement),changed);
 delete manifest.files[name];manifest.files[replacement]=sha(changed);
 manifest.evidenceFiles=[replacement];save();
 assert.throws(()=>inspectPackage(dir),/PROVENANCE/);
});
