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
 const image=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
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
async function signedPackage(t){
 const {dir,manifest,name,image}=fixture(t);
 const {generateKeyPairSync}=require('node:crypto');
 const {sealEvidenceReceipt}=require('../lib/evidence-receipt.cjs');
 const {sealPackageAttestation}=require('../lib/signed-package-attestation.cjs');
 const keys=generateKeyPairSync('ed25519'),signer={signerId:'recorder_a',privateKey:keys.privateKey};
 const capture=manifest.captureProvenance[0];
 const receipt=sealEvidenceReceipt(image,{...capture,kind:'screenshot'},signer);
 capture.capturedAt=receipt.record.capturedAt;
 manifest.oracleBindings=[{id:'cart',reference:'cart-quote-v1',revision:1,digest:'e'.repeat(64)}];
 manifest.oracleDigest=canonicalScopeDigest({bindings:manifest.oracleBindings});
 manifest.signedEvidencePolicy='ed25519-v2';
 manifest.signedCaptureReceipts=[receipt];
 manifest.signedPackageReceipt=sealPackageAttestation(manifest,signer);
 const save=()=>fs.writeFileSync(path.join(dir,'receipt.json'),JSON.stringify(manifest,null,2));
 save();
 const {verifySignedFixturePackage}=await import('../lib/signed-fixture-package.mjs');
 const options={expectedScope:manifest.scope,expectedPackageDigest:inspectPackage(dir),
  evidenceTrust:{tenantId:manifest.scope.tenantId,trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000}};
 return {dir,manifest,name,image,save,reseal:()=>{delete manifest.signedPackageReceipt;
  manifest.signedPackageReceipt=sealPackageAttestation(manifest,signer);},
  verify:()=>verifySignedFixturePackage(dir,options),options};
}


test('mixed and stale evidence cannot enter review or publication',async t=>{
 const p=await signedPackage(t);
 const {reviewDelivery,publishDelivery}=await import('../lib/phase-eh-service.mjs');
 const {verifySignedFixturePackage}=await import('../lib/signed-fixture-package.mjs');
 const scope=p.manifest.scope,scopeDigest=p.manifest.scopeDigest;
 const destination=p.dir+'-published';
 const store=new Proxy({}, {get(){throw Error('UNEXPECTED_STORE_ACCESS');}});
 const options={store,scope,scopeDigest,pending:p.dir,destination,
  requirePackageAttestation:true,evidenceTrust:p.options.evidenceTrust,proof:{payload:{previewLanguage:'en'}}};
 assert.equal(p.verify().status,'PASS');
 assert.throws(()=>verifySignedFixturePackage(p.dir,{...p.options,
  expectedScope:{...scope,runId:'old_run'},requirePackageAttestation:true}),/SCOPE_MISMATCH/);
 const original=fs.readFileSync(path.join(p.dir,'receipt.json'));
 for(const mutation of [
  m=>{m.captureProvenance[0].scope.runId='old_run';},
  m=>{m.captureProvenance[0].scope.tenantId='other_tenant';},
  m=>{m.captureProvenance[0].scopeRevision='f'.repeat(64);},
  m=>{m.signedCaptureReceipts[0].record.scope.runId='old_run';}
 ]){
  const m=JSON.parse(original);mutation(m);
  fs.writeFileSync(path.join(p.dir,'receipt.json'),JSON.stringify(m));
  assert.throws(()=>reviewDelivery(options));
  assert.throws(()=>publishDelivery(options));
  assert.equal(fs.existsSync(destination),false);
  fs.writeFileSync(path.join(p.dir,'receipt.json'),original);
 }
 assert.equal(p.verify().status,'PASS');
});

test('signed screenshot and trace receipts bind scope, revision, browser, time and bytes',()=>{
 const {generateKeyPairSync}=require('node:crypto');
 const {execFileSync}=require('node:child_process');
 const receipts=require('../lib/evidence-receipt.cjs');
 const keys=generateKeyPairSync('ed25519'),signer={signerId:'recorder_a',privateKey:keys.privateKey};
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
 const zip=execFileSync('python3',['-I','-c',"import io,sys,zipfile\nwith zipfile.ZipFile(sys.stdout.buffer,'w') as z: z.writestr('0.trace','{}')"]);
 const base={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
  caseId:'cart',engine:'chromium',viewport:{width:1280,height:720},findingId:'b'.repeat(64)};
 for(const [bytes,kind,maskPolicy] of [[png,'screenshot','fixture-private-fields-v1'],[zip,'trace','trace-counts-only-v1']]){
  const expected={...base,kind,maskPolicy};
  const receipt=receipts.sealEvidenceReceipt(bytes,expected,signer);
  const options={expected,trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000};
  assert.equal(receipts.verifyEvidenceReceipt(bytes,receipt,options).scope.runId,'run_a');
  for(const changed of [{scope:{...base.scope,runId:'old_run'}},{scopeRevision:'c'.repeat(64)},
   {caseId:'other'},{engine:'firefox'},{viewport:{width:390,height:844}},{findingId:'c'.repeat(64)}]){
   assert.throws(()=>receipts.verifyEvidenceReceipt(bytes,receipt,{...options,expected:{...expected,...changed}}),/SCOPE_MISMATCH/);
  }
  assert.throws(()=>receipts.verifyEvidenceReceipt(bytes,receipt,{...options,now:Date.now()+120000}),/EXPIRED/);
  assert.throws(()=>receipts.verifyEvidenceReceipt(Buffer.concat([bytes,Buffer.from('x')]),receipt,options),/BYTES_CHANGED/);
 }
});
