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

test('signed package verification checks actual files and independently trusted scope',async t=>{
 const p=await signedPackage(t);
 assert.equal(p.verify().captures,1);
 p.options.evidenceTrust.trustedKeys.clear();
 assert.throws(p.verify,/TRUST_REQUIRED/);
});

test('recomputed file hashes cannot replace a signed package output',async t=>{
 const p=await signedPackage(t);
 const changed=Buffer.from('different report');
 fs.writeFileSync(path.join(p.dir,'report.pdf'),changed);
 p.manifest.files['report.pdf']=sha(changed);p.save();
 p.options.expectedPackageDigest=inspectPackage(p.dir);
 assert.throws(p.verify,/SIGNED_PACKAGE_MANIFEST_CHANGED/);
});

test('signed package rejects inconsistent rule revisions and oracle digests',async t=>{
 const p=await signedPackage(t);
 p.manifest.oracleBindings[0].revision=2;p.reseal();p.save();
 p.options.expectedPackageDigest=inspectPackage(p.dir);
 assert.throws(p.verify,/SIGNED_PACKAGE_ORACLE_MISMATCH/);
});

test('attested review publication recovery and retest reject a downgraded package',async t=>{
 const p=await signedPackage(t);
 const {reviewDelivery,publishDelivery,recoverPublication,runRetest}=await import('../lib/phase-eh-service.mjs');
 const {recoverAttestedFixturePublication,runAttestedFixtureRetest}=await import('../lib/signed-fixture-staging.mjs');
 const scope=p.manifest.scope,scopeDigest=p.manifest.scopeDigest;
 const proof={payload:{previewLanguage:'en'}};
 // A valid older capture signature must never satisfy the package policy.
 p.manifest.signedEvidencePolicy='ed25519-v1';
 delete p.manifest.signedPackageReceipt;delete p.manifest.oracleBindings;
 p.save();const digest=inspectPackage(p.dir);
 p.options.expectedPackageDigest=digest;
 assert.equal(p.verify().status,'PASS');
 const store={
  getSignedDeliveryReview:()=>proof,
  getDeliveryApproval:()=>true,
  getPublicationIntent:()=>({digest,scopeDigest}),
  recordSignedDeliveryReview:()=>{throw Error('UNEXPECTED_REVIEW_WRITE');},
  beginReviewedPublication:()=>{throw Error('UNEXPECTED_PUBLICATION_WRITE');}
 };
 const options={store,scope,scopeDigest,pending:p.dir,destination:p.dir+'-published',
  proof,evidenceTrust:p.options.evidenceTrust,requirePackageAttestation:true};
 assert.throws(()=>reviewDelivery(options),/SIGNED_PACKAGE_SCOPE_MISMATCH/);
 assert.throws(()=>publishDelivery(options),/SIGNED_PACKAGE_SCOPE_MISMATCH/);
 assert.throws(()=>recoverPublication(options),/SIGNED_PACKAGE_SCOPE_MISMATCH/);
 assert.throws(()=>recoverAttestedFixturePublication({...options,requirePackageAttestation:false}),/SIGNED_PACKAGE_SCOPE_MISMATCH/);
 const retest={store,originalScope:scope,originalDirectory:p.dir,originalDigest:digest,scopeDigest,
  evidenceTrust:p.options.evidenceTrust};
 await assert.rejects(runRetest({...retest,requirePackageAttestation:true}),/SIGNED_PACKAGE_SCOPE_MISMATCH/);
 await assert.rejects(runAttestedFixtureRetest({...retest,requirePackageAttestation:false}),/SIGNED_PACKAGE_SCOPE_MISMATCH/);
 assert.equal(fs.existsSync(options.destination),false);
});
