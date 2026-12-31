import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync,sign} from 'node:crypto';
import {createRequire} from 'node:module';
import {spawnSync} from 'node:child_process';
import {openOnboarding,sha,scopeFor} from '../../lib/customer-onboarding.mjs';
import {createOnboardingServer} from '../../lib/onboarding-http.mjs';
import {startJobs} from '../../lib/onboarding-jobs.mjs';
import {preflight,SELECTORS} from '../../scripts/preflight.mjs';
const require=createRequire(import.meta.url);
const {signingBytes}=require('../../lib/qbe-intake-consent.cjs');
const temp=()=>fs.mkdtempSync(path.join(os.tmpdir(),'qa-onboarding-test-'));
const keys=()=>generateKeyPairSync('ed25519');
const signerKey=keys(),signer={id:'qa-domain-service',privateKey:signerKey.privateKey};
const sample=()=>({company:'Example Shop',contact:'Alex Example',role:'QA lead',domain:'https://staging.example.org',
 paths:['/products/shirt'],skus:['SHIRT-1'],journeys:[{id:'guest-checkout',path:'/products/shirt',sku:'SHIRT-1',
 variant:'M',quantity:1,subtotal:'24.00'}],language:'en',retests:1,timezone:'Europe/Rome',
 access:'public-staging',secretReference:'',permissionUntil:new Date(Date.now()+7*86400000).toISOString().slice(0,10),
 rules:{taxMode:'exclusive',taxBps:2400,taxShipping:false,shippingEnabled:true,freeShippingEnabled:true,shippingMinor:400,
 freeShippingThresholdMinor:5000,thresholdBasis:'after-discount',couponsEnabled:false,rounding:'half-up'},authority:true,privateStaging:true,scopeAndExclusions:true});
const operator={role:'operator',subject:'operator'};
const client={role:'client',subject:'alex@example.org'};
const other={role:'client',subject:'other@example.org'};
const select=()=>({'guest-checkout':Object.fromEntries(SELECTORS.map(k=>[k,'[data-qa="'+k+'"]']))});

test('scope, isolation, versioning and proof gates',async()=>{
 const root=temp(),store=openOnboarding(path.join(root,'private'));
 try{
  let a=store.create(client);
  assert.throws(()=>store.load(a.id,other),/NOT_FOUND/);
  assert.throws(()=>store.save(a.id,client,99,sample()),/VERSION_CONFLICT/);
  assert.throws(()=>store.save(a.id,client,a.version,{...sample(),password:'no'}),/INVALID_FIELDS/);
  a=store.save(a.id,client,a.version,{...sample(),authority:false});
  assert.throws(()=>store.submit(a.id,client,a.version,signer),/REQUIRED_FIELDS/);
  a=store.save(a.id,client,a.version,{...sample(),domain:'https://127.0.0.1'});
  assert.throws(()=>store.submit(a.id,client,a.version,signer),/INVALID_DOMAIN/);
  a=store.save(a.id,client,a.version,{...sample(),paths:['//evil.example.org']});
  assert.throws(()=>store.submit(a.id,client,a.version,signer),/INVALID_SCOPE/);
  a=store.save(a.id,client,a.version,sample());
  a=store.submit(a.id,client,a.version,signer);
  assert.equal(a.state,'awaiting_dns');
  assert.equal(a.consent.digest,a.digest);
  await assert.rejects(store.verifyDns(a.id,client,signer,{resolveTxt:async()=>[['wrong']]}),/DOMAIN_DNS_CHALLENGE_MISSING/);
  assert.throws(()=>store.approve(a.id,client,a.version,select()),/FORBIDDEN/);
  assert.throws(()=>store.approve(a.id,operator,a.version,select()),/FRESH_DOMAIN/);
  const old=a;
  a=store.reopen(a.id,client,a.version);
  assert.equal(a.state,'draft');assert.equal(a.data.authority,false);assert.equal(a.consent,undefined);
  assert.throws(()=>store.submit(a.id,client,old.version,signer),/VERSION_CONFLICT/);
  assert.equal(store.list(other).length,0);
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});

test('DNS observation cannot overwrite a concurrent revision',async()=>{
 const root=temp(),store=openOnboarding(path.join(root,'private'));
 try{
  let a=store.create(client);a=store.save(a.id,client,a.version,sample());a=store.submit(a.id,client,a.version,signer);
  let resolve;const dns={resolveTxt:()=>new Promise(r=>{resolve=r;})};
  const pending=store.verifyDns(a.id,operator,signer,dns);
  const token=a.challenge.payload.token;
  store.reopen(a.id,client,a.version);resolve([[token]]);
  await assert.rejects(pending,/VERSION_CONFLICT/);
  assert.equal(store.load(a.id,client).state,'draft');
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});

test('HTTP, automated intake, private export, and independent certification',async()=>{
 const root=temp(),dataDir=path.join(root,'private'),store=openOnboarding(dataDir);
 let config={origin:'http://127.0.0.1:8080',dataDir,operatorToken:'a'.repeat(64),mailReady:true};
 let answers=new Map();
 const resolver={resolveTxt:async n=>answers.has(n)?[[answers.get(n)]]:[]};
 const server=createOnboardingServer({config,store,signer,resolver});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 config.origin='http://127.0.0.1:'+server.address().port;
 const sent=[],jobs=startJobs({config,store,signer,resolver,transport:async(_,m)=>sent.push(m)});
 async function call(url,body,cookie,origin=config.origin){
  const res=await fetch(config.origin+url,{method:body===undefined?'GET':'POST',
   headers:{...(body===undefined?{}:{'content-type':'application/json',origin}),...(cookie?{cookie}:{})},
   ...(body===undefined?{}:{body:JSON.stringify(body)})});
  return {status:res.status,json:await res.json(),cookie:res.headers.get('set-cookie')?.split(';')[0]};
 }
 async function login(address){
  assert.equal((await call('/api/login',{email:address})).status,202);
  const m=store.claimMail();assert.ok(m);
  const token=m.body.match(/#verify=([A-Za-z0-9_-]{43})/)[1];store.finishMail(m.id,true,m.attempts);
  const result=await call('/api/verify',{token});assert.equal(result.status,200);
  assert.equal((await call('/api/verify',{token})).status,401);return result.cookie;
 }
 try{
  assert.equal((await call('/api/apps',{})).status,401);
  assert.equal((await call('/api/login',{email:'alex@example.org'},null,'https://evil.example')).status,403);
  const c=await login('alex@example.org'),c2=await login('other@example.org');
  let r=await call('/api/apps',{},c);assert.equal(r.status,201);let a=r.json.app;
  assert.equal((await call('/api/apps/'+a.id,undefined,c2)).status,404);
  assert.equal((await call('/api/health',undefined,c)).status,403);
  r=await call('/api/apps/'+a.id+'/save',{version:a.version,data:sample()},c);a=r.json.app;
  r=await call('/api/apps/'+a.id+'/submit',{version:a.version},c);a=r.json.app;
  assert.equal(a.state,'awaiting_dns');assert.ok(a.challenge.value);
  answers.set(a.challenge.name,a.challenge.value);
  await jobs.tick();
  r=await call('/api/apps/'+a.id,undefined,c);a=r.json.app;
  assert.equal(a.state,'intake_complete');
  const intake=JSON.parse(fs.readFileSync(path.join(dataDir,'exports',a.id+'-r1-intake.json')));
  assert.equal(intake.consent.digest,intake.digest);assert.equal(intake.executionAuthorized,false);
  assert.ok(sent.length>=1);
  assert.equal((await call('/api/apps/'+a.id+'/approve',{version:a.version,selectors:select()},c)).status,403);
  r=await call('/api/operator/login',{token:config.operatorToken});assert.equal(r.status,200);const op=r.cookie;
  r=await call('/api/apps/'+a.id+'/approve',{version:a.version,selectors:{}},op);
  assert.equal(r.status,400);
  a=(await call('/api/apps/'+a.id,undefined,op)).json.app;
  r=await call('/api/apps/'+a.id+'/approve',{version:a.version,selectors:select(),review:{selectorsReviewed:true,businessReviewed:true}},op);
  assert.equal(r.status,200);a=r.json.app;assert.equal(a.state,'export_pending');
  await jobs.tick();
  a=(await call('/api/apps/'+a.id,undefined,op)).json.app;assert.equal(a.state,'ready_for_configuration');
  const exportDir=path.join(dataDir,'exports',a.id+'-r1-config');
  assert.deepEqual(await preflight(exportDir),{errors:[],warnings:[]});
  assert.ok(fs.existsSync(path.join(exportDir,'onboarding-receipt.json')));
  const req=(await call('/api/apps/'+a.id+'/proof-request',undefined,op)).json;
  assert.equal(req.scope.orderId,a.id);
  const rep=keys(),domainPub=signerKey.publicKey.export({type:'spki',format:'pem'});
  const repPub=rep.publicKey.export({type:'spki',format:'pem'});
  const trust=path.join(dataDir,'trust.json');
  fs.writeFileSync(trust,JSON.stringify({signers:[
   {id:signer.id,role:'domain-verifier',tenantId:'qa-onboarding',domain:sample().domain,publicKey:domainPub},
   {id:'customer-rep',role:'authorized-representative',tenantId:'qa-onboarding',domain:sample().domain,publicKey:repPub}
  ]}),{mode:0o600});
  const old=process.env.QBE_INTAKE_TRUST_PATH;process.env.QBE_INTAKE_TRUST_PATH=trust;
  try{
   const payload={scope:req.scope,digest:req.draft.digest,domain:req.draft.domain,revision:req.draft.revision,
    decision:'accept',actorId:'customer-rep',issuedAt:Date.now()-1000,expiresAt:Date.now()+60000,
    sourceSha256:req.representativeSourceSha256};
   const signed=p=>({payload:p,signature:sign(null,signingBytes(p),rep.privateKey).toString('base64')});
   const oldSource=sha(signingBytes(req.domainProof.payload));
   r=await call('/api/apps/'+a.id+'/certify',{version:a.version,representative:signed({...payload,sourceSha256:oldSource})},op);
   assert.equal(r.status,422);
   r=await call('/api/apps/'+a.id+'/certify',{version:a.version,representative:signed({...payload,sourceSha256:'0'.repeat(64)})},op);
   assert.equal(r.status,422);
   const proof=signed(payload);
   r=await call('/api/apps/'+a.id+'/certify',{version:a.version,representative:{...proof,signature:'AAAA'}},op);
   assert.equal(r.status,422);
   r=await call('/api/apps/'+a.id+'/certify',{version:a.version,representative:proof},op);
   assert.equal(r.status,200);assert.equal(r.json.app.state,'certified');
   const {verifyScopedOnboardingAcceptance}=require('../../lib/qbe-intake-history.cjs');
   const record=JSON.parse(store.db.prepare('SELECT record FROM consent_history WHERE app=? AND revision=?').get(a.id,1).record);
   const audit=verifyScopedOnboardingAcceptance(record);
   assert.equal(audit.verified,true);assert.equal(audit.executionAuthorized,false);
   const changed=structuredClone(record);changed.data.rules.taxBps++;
   assert.throws(()=>verifyScopedOnboardingAcceptance(changed),/PORTAL_CONTRACT|PORTAL_DIGEST/);
   const forged=structuredClone(record);forged.proofs.representative.signature=Buffer.alloc(64).toString('base64');
   assert.throws(()=>verifyScopedOnboardingAcceptance(forged),/SIGNATURE_INVALID/);
   assert.equal(verifyScopedOnboardingAcceptance(record,{now:audit.expiresAt+1}).effectiveState,'expired');
   const runAudit=()=>spawnSync(process.execPath,['scripts/audit-onboarding-consent.mjs',path.join(dataDir,'onboarding.sqlite'),a.id,'1'],
    {encoding:'utf8',env:process.env,timeout:10000});
   const observed=runAudit();assert.equal(observed.status,0,observed.stderr);
   assert.equal(JSON.parse(observed.stdout).currentState,'certified');
   store.revoke(a.id,client,r.json.app.version);
   assert.equal(JSON.parse(runAudit().stdout).currentState,'revoked');
  }finally{if(old===undefined)delete process.env.QBE_INTAKE_TRUST_PATH;else process.env.QBE_INTAKE_TRUST_PATH=old;}
  assert.equal((await call('/api/logout',{},op)).status,200);
  assert.equal((await call('/api/health',undefined,op)).status,401);
 }finally{jobs.stop();await new Promise(r=>server.close(r));store.close();fs.rmSync(root,{recursive:true,force:true});}
});

test('expired and used links cannot authenticate',()=>{
 const root=temp(),store=openOnboarding(path.join(root,'private'));
 try{
  store.loginRequest('alex@example.org','http://127.0.0.1:8080',1000);
  const m=store.claimMail(1000),token=m.body.match(/#verify=([A-Za-z0-9_-]{43})/)[1];
  assert.throws(()=>store.consume(token,1801001),/LINK_INVALID/);
  const s=store.consume(token,1001);assert.equal(store.auth(s,1002).subject,'alex@example.org');
  assert.throws(()=>store.consume(token,1002),/LINK_INVALID/);
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});


test('archival enforces retention and purges only recognized private files',async()=>{
 const {purgeOnboardingFiles}=await import('../../lib/onboarding-jobs.mjs');
 const root=temp(),dir=path.join(root,'private'),store=openOnboarding(dir);
 try{
  let a=store.create(client);
  assert.throws(()=>store.archive(a.id,client,a.version),/FORBIDDEN/);
  a=store.archive(a.id,operator,a.version);
  assert.throws(()=>store.purge(a.id,a.version,a.purgeAt-1),/PURGE_NOT_ALLOWED/);
  assert.equal(store.archivedDue(a.purgeAt).length,1);
  const exports=path.join(dir,'exports');fs.mkdirSync(exports,{mode:0o700});
  const intake=path.join(exports,a.id+'-r1-intake.json'),bad=path.join(exports,a.id+'-unexpected');
  fs.writeFileSync(intake,'private',{mode:0o600});fs.writeFileSync(bad,'keep',{mode:0o600});
  assert.throws(()=>purgeOnboardingFiles(a.id,exports),/PURGE_FILE_INVALID/);
  assert.ok(fs.existsSync(intake));fs.unlinkSync(bad);
  purgeOnboardingFiles(a.id,exports);assert.equal(fs.existsSync(intake),false);
  store.purge(a.id,a.version,a.purgeAt);assert.throws(()=>store.load(a.id,client),/NOT_FOUND/);
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});

test('failed mail is retried without sending expired login links',()=>{
 const root=temp(),store=openOnboarding(path.join(root,'private'));
 try{
  store.loginRequest('alex@example.org','http://127.0.0.1:8080',1000);
  const mail=store.claimMail(1000);
  for(let i=0;i<8;i++)store.finishMail(mail.id,false,i,1000);
  assert.equal(store.mailHealth().failed,1);
  assert.equal(store.retryMail(),0);
  assert.equal(store.mailHealth().pending,0);
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});


test('colleague invitations expose one question and reject stale or foreign answers',()=>{
 const root=temp(),store=openOnboarding(path.join(root,'private'));
 try{
  let a=store.create(client);a=store.save(a.id,client,a.version,{...sample(),rules:{}});
  store.inviteColleague(a.id,client,a.version,'taxMode','colleague@example.org');
  const m=store.claimMail(),token=m.body.match(/#verify=([A-Za-z0-9_-]{43})/)[1];
  store.finishMail(m.id,true,m.attempts);
  const session=store.consume(token),actor=store.auth(session);
  assert.equal(actor.role,'colleague');assert.equal(store.colleagueQuestion(actor).field,'taxMode');
  assert.throws(()=>store.list(actor),/UNAUTHORIZED/);
  assert.throws(()=>store.load(a.id,actor),/NOT_FOUND/);
  assert.throws(()=>store.answerColleague(actor,'invalid'),/INVALID_BUSINESS_RULES/);
  store.answerColleague(actor,'exclusive');
  assert.equal(store.load(a.id,client).data.rules.taxMode,'exclusive');
  assert.throws(()=>store.answerColleague(actor,'none'),/QUESTION_EXPIRED/);
  assert.throws(()=>store.consume(token),/LINK_INVALID/);
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});

test('expired permission blocks further admission and can be reopened',()=>{
 const root=temp(),store=openOnboarding(path.join(root,'private'));
 try{
  let a=store.create(client);a=store.save(a.id,client,a.version,sample());
  a=store.submit(a.id,client,a.version,signer);
  store.expireDue(Date.parse(a.permission.expiresAt)+1);
  a=store.load(a.id,client);assert.equal(a.state,'expired');
  assert.equal(store.reopen(a.id,client,a.version).state,'draft');
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});


test('revocation blocks admission and preserves the audit trail',()=>{
 const root=temp(),store=openOnboarding(path.join(root,'private'));
 try{
  let a=store.create(client);a=store.save(a.id,client,a.version,sample());a=store.submit(a.id,client,a.version,signer);
  a=store.revoke(a.id,client,a.version);assert.equal(a.state,'revoked');assert.equal(a.permission.status,'REVOKED');
  assert.ok(store.history(a.id,client).some(e=>e.kind==='permission_revoked'));
  assert.throws(()=>store.approve(a.id,operator,a.version,select(),{selectorsReviewed:true,businessReviewed:true}),/FRESH_DOMAIN/);
  a=store.reopen(a.id,client,a.version);assert.equal(a.state,'draft');assert.equal(a.revocation,undefined);
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});

test('shipping without a free threshold and legacy rule profiles remain supported',async()=>{
 const {buildRuleQuestionnaire,projectRuleProfile}=await import('../../lib/product-business-rules.mjs');
 const scope={tenantId:'tenant',orderId:'order'};
 const base={currency:'EUR',precision:2,taxMode:'none',shippingEnabled:true,shippingMinor:400,couponsEnabled:false,rounding:'half-up'};
 const old=buildRuleQuestionnaire(scope,[],{...base,freeShippingThresholdMinor:5000,thresholdBasis:'after-discount'});
 assert.deepEqual(old.questions,{});assert.equal(projectRuleProfile(old,1).checkoutScope.freeShippingThresholdMinor,5000);
 const q=buildRuleQuestionnaire(scope,[],{...base,freeShippingEnabled:false});
 assert.deepEqual(q.questions,{});assert.equal(projectRuleProfile(q,1).checkoutScope.freeShippingEnabled,false);
});

test('first-client scope rejects extra journeys and unapproved retest counts',()=>{
 const root=temp(),store=openOnboarding(path.join(root,'private'));
 try{
  let a=store.create(client);
  a=store.save(a.id,client,a.version,{...sample(),journeys:[...sample().journeys,{...sample().journeys[0],id:'second'}]});
  assert.throws(()=>store.submit(a.id,client,a.version,signer),/FIRST_CLIENT_SCOPE_UNSUPPORTED/);
  a=store.save(a.id,client,a.version,{...sample(),retests:0});
  assert.throws(()=>store.submit(a.id,client,a.version,signer),/FIRST_CLIENT_SCOPE_UNSUPPORTED/);
 }finally{store.close();fs.rmSync(root,{recursive:true,force:true});}
});
