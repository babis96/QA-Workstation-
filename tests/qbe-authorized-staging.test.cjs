'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const {issueDomainChallenge,verifyDomainChallenge}=require('../lib/qbe-domain-control.cjs');
const {draftIntake}=require('../lib/qbe-intake.cjs');
const {signingBytes}=require('../lib/qbe-intake-consent.cjs');
const {publicAddress,pinAddresses,authorize,issueAuthorizedStagingGrant,runAuthorizedStaging}=require('../lib/qbe-authorized-staging.cjs');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const key=()=>{
 const pair=crypto.generateKeyPairSync('ed25519');
 return {privateKey:pair.privateKey.export({type:'pkcs8',format:'pem'}),
  publicKey:pair.publicKey.export({type:'spki',format:'pem'})};
};
const sign=(payload,privateKey)=>({payload,signature:crypto.sign(null,signingBytes(payload),privateKey).toString('base64')});
async function setup(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-staging-test-'));
 fs.chmodSync(root,0o700);
 const old=process.env.QBE_INTAKE_TRUST_PATH;
 const trustPath=path.join(root,'trust.json');
 process.env.QBE_INTAKE_TRUST_PATH=trustPath;
 t.after(()=>{if(old===undefined)delete process.env.QBE_INTAKE_TRUST_PATH;else process.env.QBE_INTAKE_TRUST_PATH=old;
  fs.rmSync(root,{recursive:true,force:true});});
 const domain='https://shop.example.org',scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const intake={domain,urls:[domain+'/catalog',domain+'/product/lamp'],skus:['L10'],
  journeys:['catalog'],language:'el',currency:'EUR',environment:'staging',retests:0};
 const draft=draftIntake(intake,1),now=Date.now(),domainKey=key(),repKey=key(),approvalKey=key();
 const signers=[['domain_a','domain-verifier',domainKey],['rep_a','authorized-representative',repKey],
  ['approver_a','staging-execution-approver',approvalKey]].map(([id,role,k])=>
   ({id,role,tenantId:scope.tenantId,domain,publicKey:k.publicKey}));
 fs.writeFileSync(trustPath,JSON.stringify({signers}),{mode:0o600});
 const challenge=issueDomainChallenge({scope,draft,signerId:'domain_a',privateKey:domainKey.privateKey,now});
 const proof=await verifyDomainChallenge({scope,draft,signerId:'domain_a',privateKey:domainKey.privateKey,
  challenge,resolver:{resolveTxt:async()=>[[challenge.payload.token]]},now:()=>now});
 const representative=sign({scope,digest:draft.digest,domain,revision:1,issuedAt:now,expiresAt:now+300000,
  actorId:'rep_a',decision:'accept',sourceSha256:sha(signingBytes(proof.domainProof.payload))},repKey.privateKey);
 const payload={version:1,method:'staging-readonly-v1',scope,domain,draftDigest:draft.digest,revision:1,
  domainProofSha256:sha(signingBytes(proof.domainProof.payload)),
  consentSha256:sha(signingBytes(representative.payload)),actorId:'approver_a',
  nonce:crypto.randomBytes(16).toString('hex'),issuedAt:now,expiresAt:now+200000,
  limits:{requests:2,bytes:1024,durationMs:10000}};
 const bundle={scope,intake,revision:1,acceptance:{representative,domainProof:proof.domainProof,
  domainSourceBase64:proof.domainSource.toString('base64')},grant:sign(payload,approvalKey.privateKey)};
 return {root,trustPath,signers,bundle,approvalKey,now};
}
const publicDns=async()=>[{address:'93.184.216.34',family:4}];
const response=(status=200,bytes=10)=>({status,bytes,sha256:sha(Buffer.alloc(bytes)),
 headers:{hsts:true,nosniff:true,csp:false}});

test('public DNS excludes private, special, mapped and mixed answers',()=>{
 for(const ip of ['127.0.0.1','10.1.1.1','169.254.169.254','100.64.0.1','192.0.2.1',
  '198.18.1.1','224.0.0.1','::1','::ffff:127.0.0.1','fc00::1','2001:db8::1','2002::1'])
  assert.equal(publicAddress(ip),false,ip);
 assert.equal(publicAddress('93.184.216.34'),true);
 assert.equal(publicAddress('2606:4700:4700::1111'),true);
 assert.throws(()=>pinAddresses([{address:'93.184.216.34',family:4},{address:'127.0.0.1',family:4}]),/DNS_NOT_PUBLIC/);
});
test('signed staging grant is scope-bound and expires',async t=>{
 const {bundle,now}=await setup(t);
 assert.equal(authorize(bundle,now).draft.environment,'staging');
 const changed=structuredClone(bundle);changed.intake.urls[0]=changed.intake.domain+'/other';
 assert.throws(()=>authorize(changed,now));
 const prod=structuredClone(bundle);prod.intake.environment='production';
 assert.throws(()=>authorize(prod,now),/SCOPE_INVALID/);
 const tampered=structuredClone(bundle);tampered.grant.payload.nonce='0'.repeat(32);
 assert.throws(()=>authorize(tampered,now),/SIGNATURE_INVALID/);
 assert.throws(()=>authorize(bundle,now+400000));
});
test('one-use grant rejects replay and preserves private observations',async t=>{
 const {root,bundle}=await setup(t);let calls=[];
 const opts={journalDir:root,resolve:publicDns,request:async(url,addresses,limits)=>{
  calls.push(url);assert.equal(addresses[0].address,'93.184.216.34');assert.ok(limits.maxBytes<=1024);return response();
 }};
 const report=await runAuthorizedStaging(bundle,opts);
 assert.equal(report.complete,true);assert.equal(report.testDouble,true);
 assert.equal(report.deliveryAuthorized,false);assert.equal(report.bytes,20);assert.equal(calls.length,2);
 await assert.rejects(runAuthorizedStaging(bundle,opts),/GRANT_REPLAY/);
 assert.equal(calls.length,2);
});
test('grant issuance requires an enrolled matching approver and bounded limits',async t=>{
 const {bundle,approvalKey,now}=await setup(t);
 const {grant,...base}=bundle;
 const options={actorId:'approver_a',privateKey:approvalKey.privateKey,
  limits:{requests:2,bytes:1024,durationMs:10000},ttlMs:10000,now};
 const issued=issueAuthorizedStagingGrant(base,options);
 assert.notEqual(issued.grant.payload.nonce,grant.payload.nonce);
 assert.equal(authorize(issued,now).draft.digest,grant.payload.draftDigest);
 assert.throws(()=>issueAuthorizedStagingGrant(base,{...options,privateKey:key().privateKey}),/SIGNATURE_INVALID/);
 assert.throws(()=>issueAuthorizedStagingGrant(base,{...options,limits:{...options.limits,requests:1}}),/GRANT_INVALID/);
});
test('private DNS and denied responses stop remaining requests',async t=>{
 const {root,bundle}=await setup(t);let calls=0;
 const report=await runAuthorizedStaging(bundle,{journalDir:root,
  resolve:async()=>[{address:'127.0.0.1',family:4}],request:async()=>{calls++;return response();}});
 assert.equal(calls,0);assert.equal(report.complete,false);
 assert.deepEqual(report.observations.map(o=>o.reason),['STAGING_DNS_NOT_PUBLIC','STAGING_DNS_NOT_PUBLIC']);
 const second=structuredClone(bundle);second.grant.payload.nonce=crypto.randomBytes(16).toString('hex');
 // A changed grant cannot be used without a new signature.
 assert.throws(()=>authorize(second,Date.now()),/SIGNATURE_INVALID/);
});
test('revoked approver is checked again after DNS',async t=>{
 const {root,bundle,trustPath,signers}=await setup(t);let calls=0;
 const report=await runAuthorizedStaging(bundle,{journalDir:root,resolve:async()=>{
  fs.writeFileSync(trustPath,JSON.stringify({signers:signers.slice(0,2)}));return publicDns();
 },request:async()=>{calls++;return response();}});
 assert.equal(calls,0);assert.equal(report.complete,false);
 assert.equal(report.observations[0].status,'blocked');
});
test('byte overflow and transport failures cannot become successful observations',async t=>{
 const {root,bundle}=await setup(t);
 const report=await runAuthorizedStaging(bundle,{journalDir:root,resolve:publicDns,request:async()=>response(200,1025)});
 assert.equal(report.complete,false);assert.equal(report.bytes,0);
 assert.equal(report.observations[0].reason,'STAGING_RESPONSE_INVALID');
});
test('access denial stops the run and redirects are never followed',async t=>{
 const {root,bundle,approvalKey}=await setup(t);let calls=[];
 const first=await runAuthorizedStaging(bundle,{journalDir:root,resolve:publicDns,request:async url=>{
  calls.push(url);return response(403);
 }});
 assert.equal(first.complete,false);assert.equal(calls.length,1);
 assert.equal(first.observations[1].reason,'STAGING_ACCESS_STOPPED');
 const next=structuredClone(bundle),payload={...next.grant.payload,nonce:crypto.randomBytes(16).toString('hex')};
 next.grant=sign(payload,approvalKey.privateKey);calls=[];
 const redirect=await runAuthorizedStaging(next,{journalDir:root,resolve:publicDns,request:async url=>{
  calls.push(url);return response(302);
 }});
 assert.equal(redirect.observations[0].http,302);
 assert.deepEqual(calls,bundle.intake.urls);
});
test('the staging approver cannot reuse the representative identity or key',async t=>{
 const {bundle,approvalKey,trustPath,signers,now}=await setup(t);
 const {grant,...base}=bundle;
 const opts={actorId:'approver_a',privateKey:approvalKey.privateKey,
  limits:{requests:2,bytes:1024,durationMs:10000},ttlMs:10000,now};
 const representative=signers.find(s=>s.role==='authorized-representative');
 fs.writeFileSync(trustPath,JSON.stringify({signers:signers.map(s=>
  s.role==='staging-execution-approver'?{...s,publicKey:representative.publicKey}:s)}));
 assert.throws(()=>issueAuthorizedStagingGrant(base,opts),/SIGNATURE_INVALID/);
 fs.writeFileSync(trustPath,JSON.stringify({signers:signers.map(s=>
  s.role==='staging-execution-approver'?{...s,id:representative.id}:s)}));
 assert.throws(()=>issueAuthorizedStagingGrant(base,{...opts,actorId:representative.id}),/GRANT_INVALID/);
});
