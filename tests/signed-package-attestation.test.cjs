'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {generateKeyPairSync,createHash}=require('node:crypto');
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const {signerIdentity,sealPackageAttestation,verifyPackageAttestation}=require('../lib/signed-package-attestation.cjs');
const sha=value=>createHash('sha256').update(value).digest('hex');
const keys=generateKeyPairSync('ed25519'),other=generateKeyPairSync('ed25519');
const signer={signerId:'recorder_a',privateKey:keys.privateKey};
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const trust={tenantId:'tenant_a',trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000};
function manifest(){
 const m={version:1,signedEvidencePolicy:'ed25519-v2',scope,scopeRevision:'a'.repeat(64),
  oracleDigest:'b'.repeat(64),files:{'report.pdf':sha('pdf'),'index.html':sha('html')},
  captureProvenance:[{caseId:'cart',engine:'chromium',sha256:sha('png')}]};
 m.signedPackageReceipt=sealPackageAttestation(m,signer);
 return m;
}
const verify=m=>verifyPackageAttestation(m,{expectedScope:scope,trust});
test('package attestation binds all file bytes and provenance to the exact manifest',()=>{
 const m=manifest(),record=verify(m);
 assert.equal(record.kind,'fixture-package');
 for(const change of [
  n=>n.files['report.pdf']=sha('altered pdf'),
  n=>n.files['index.html']=sha('altered html'),
  n=>n.captureProvenance[0].engine='firefox',
  n=>n.oracleDigest='c'.repeat(64),
  n=>n.extra='unreviewed',
 ]){
  const n=structuredClone(m);change(n);
  assert.throws(()=>verify(n),/SIGNED_PACKAGE_MANIFEST_CHANGED/);
 }
});
test('package attestation rejects foreign scope, untrusted keys and stale signatures',()=>{
 const m=manifest();
 assert.throws(()=>verifyPackageAttestation(m,{expectedScope:{...scope,runId:'run_b'},trust}),/SCOPE_MISMATCH/);
 assert.throws(()=>verifyPackageAttestation(m,{expectedScope:scope,trust:{...trust,tenantId:'tenant_b'}}),/TRUST_REQUIRED/);
 assert.throws(()=>verifyPackageAttestation(m,{expectedScope:scope,trust:{...trust,trustedKeys:new Map()}}),/TRUST_REQUIRED/);
 assert.throws(()=>verifyPackageAttestation(m,{expectedScope:scope,trust:{...trust,trustedKeys:new Map([['recorder_a',other.publicKey]])}}),/SIGNATURE_INVALID/);
 assert.throws(()=>verifyPackageAttestation(m,{expectedScope:scope,trust:{...trust,now:Date.now()+120000}}),/EXPIRED/);
 assert.throws(()=>verifyPackageAttestation(m,{expectedScope:scope,trust:{...trust,now:Date.now()-120000}}),/EXPIRED/);
});
test('package attestation rejects signature tampering and policy downgrades',()=>{
 const m=manifest(),n=structuredClone(m),s=n.signedPackageReceipt.signature;
 n.signedPackageReceipt.signature=(s[0]==='A'?'B':'A')+s.slice(1);
 assert.throws(()=>verify(n),/SIGNATURE_INVALID/);
 const changed=structuredClone(m);changed.signedEvidencePolicy='ed25519-v1';
 assert.throws(()=>verify(changed),/ATTESTATION_INVALID/);
 const missing=structuredClone(m);delete missing.signedPackageReceipt;
 assert.throws(()=>verify(missing),/ATTESTATION_INVALID/);
 assert.throws(()=>sealPackageAttestation(m,signer),/ATTESTATION_INVALID/);
});
test('package signer identity binds the actual public key as well as the signer ID',()=>{
 assert.deepEqual(signerIdentity(signer),signerIdentity(signer));
 assert.notDeepEqual(signerIdentity(signer),signerIdentity({...signer,privateKey:other.privateKey}));
 assert.notDeepEqual(signerIdentity(signer),signerIdentity({...signer,signerId:'recorder_b'}));
});
test('a separate process verifies package attestations using only the public key',()=>{
 const m=manifest(),modulePath=path.resolve(__dirname,'../lib/signed-package-attestation.cjs');
 const code="const {verifyPackageAttestation}=require(process.argv[1]);const p=JSON.parse(process.argv[2]);"+
  "const r=verifyPackageAttestation(p.manifest,{expectedScope:p.scope,trust:{tenantId:p.scope.tenantId,"+
  "trustedKeys:new Map([['recorder_a',p.publicKey]]),maxAgeMs:60000}});console.log(r.manifestSha256);";
 const payload={manifest:m,scope,publicKey:keys.publicKey.export({format:'pem',type:'spki'}).toString()};
 const child=spawnSync(process.execPath,['-e',code,modulePath,JSON.stringify(payload)],{encoding:'utf8'});
 assert.equal(child.status,0,child.stderr);
 assert.equal(child.stdout.trim(),verify(m).manifestSha256);
});
