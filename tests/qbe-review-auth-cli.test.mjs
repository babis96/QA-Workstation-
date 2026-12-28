import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import https from 'node:https';
import net from 'node:net';
import {spawn,spawnSync,execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {generateKeyPairSync,createHash,sign} from 'node:crypto';
import storeModule from '../lib/qbe-store.cjs';
import delivery from '../lib/qbe-delivery.cjs';
import {publishDelivery,reviewDelivery} from '../lib/phase-eh-service.mjs';
import attestation from '../lib/signed-package-attestation.cjs';
import fixtureModel from '../lib/fixture-result-model.cjs';
import {loadReviewEvidenceTrust} from '../lib/qbe-review-evidence-trust.mjs';
import {fixturePdf} from './helpers/fixture-pdf.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
const b64=v=>Buffer.from(JSON.stringify(v)).toString('base64url');
const shellQuote=s=>"'"+s.replaceAll("'","'\\''")+"'";
async function freePort(){
 const server=net.createServer();
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const port=server.address().port;await new Promise(resolve=>server.close(resolve));return port;
}
function getHttps(url,ca){
 return new Promise((resolve,reject)=>{
  https.get(url,{ca},response=>{response.resume();response.on('end',()=>resolve(response));}).on('error',reject);
 });
}
test('interactive review authenticates with a local OIDC provider and records only the scoped decision',{timeout:45000},async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-review-cli-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const cert=path.join(root,'cert.pem'),tlsKey=path.join(root,'tls.key');
 execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1',
  '-keyout',tlsKey,'-out',cert,'-subj','/CN=127.0.0.1','-addext','subjectAltName=IP:127.0.0.1'],
  {stdio:'ignore',timeout:15000});
 const issuerKey=generateKeyPairSync('ed25519'),reviewer=generateKeyPairSync('ed25519');
 const publicPem=k=>k.export({format:'pem',type:'spki'});
 let request,issuer,exchanges=0;
 const provider=https.createServer({key:fs.readFileSync(tlsKey),cert:fs.readFileSync(cert)},async(req,res)=>{
  const url=new URL(req.url,issuer);
  if(url.pathname==='/authorize'){
   request=Object.fromEntries(url.searchParams);
   const target=new URL(request.redirect_uri);
   target.searchParams.set('state',request.state);target.searchParams.set('code','single-code');
   target.searchParams.set('iss',issuer);res.writeHead(302,{location:target.href}).end();return;
  }
  if(url.pathname!=='/token'||req.method!=='POST'){res.writeHead(404).end();return;}
  let raw='';for await(const chunk of req)raw+=chunk;
  const form=new URLSearchParams(raw);exchanges++;
  const challenge=createHash('sha256').update(form.get('code_verifier')||'').digest('base64url');
  if(exchanges!==1||!request||form.get('code')!=='single-code'||form.get('redirect_uri')!==request.redirect_uri||
   challenge!==request.code_challenge){res.writeHead(400).end();return;}
  const now=Math.floor(Date.now()/1000),claims={iss:issuer,sub:'subject-a',aud:'qa-client',acr:'urn:human',
   nonce:request.nonce,iat:now,auth_time:now,exp:now+300};
  const data=b64({alg:'EdDSA',kid:'issuer-key',typ:'JWT'})+'.'+b64(claims);
  const token=data+'.'+sign(null,Buffer.from(data),issuerKey.privateKey).toString('base64url');
  res.writeHead(200,{'content-type':'application/json'}).end(JSON.stringify({id_token:token}));
 });
 await new Promise(resolve=>provider.listen(0,'127.0.0.1',resolve));
 t.after(()=>provider.close());
 issuer='https://127.0.0.1:'+provider.address().port;
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},pending=path.join(root,'pending');
 fs.mkdirSync(pending,{mode:0o700});
 const files={};
 for(const name of ['index.html','report.pdf','premium-en.html','premium-en.pdf','premium-el.html','premium-el.pdf']){
  const bytes=name.endsWith('.pdf')?fixturePdf('Synthetic report'):Buffer.from('Synthetic '+name);
  fs.writeFileSync(path.join(pending,name),bytes,{mode:0o600});files[name]=sha(bytes);
 }
 const caseDigest='a'.repeat(64),targetDigest='b'.repeat(64),site='Fixture shop';
 const scopeRevision=delivery.canonicalScopeDigest({scope,caseDigest,targetDigest});
 const scopeDigest=delivery.canonicalScopeDigest({scope,site,caseDigest,targetDigest});
 const recorder=generateKeyPairSync('ed25519'),oracleBindings=[],viewport={width:1280,height:720};
 const outcomes=['chromium','firefox','webkit'].map(engine=>({id:'home',engine,viewport,
  identity:engine+':home',status:'expected',findingId:null,fingerprints:[],visibleCount:1,
  modelFindings:[],causes:[],outcomeKind:'passed',reason:'EXPECTED_OBSERVATIONS'}));
 const plannedCases=['home'],businessCases=[],plannerCases=[],viewports=[viewport];
 const manifest={version:1,synthetic:true,scope,scopeRevision,scopeDigest,caseDigest,targetDigest,site,
  premiumLanguages:['el','en'],files,evidenceProvenanceVersion:2,evidenceFiles:[],captureProvenance:[],
  signedEvidencePolicy:'ed25519-v2',signedCaptureReceipts:[],outcomes,plannedCases,businessCases,plannerCases,viewports,
  results:outcomes.map(({id,engine,viewport,identity,status})=>({id,engine,viewport,identity,status})),
  reportSummary:{total:3,completed:3,counts:{expected:3,unexpected:0,skipped:0}},
  resultModel:fixtureModel.fixtureResultModel({scopeRevision,plannedCases,businessCases,plannerCases,viewports,results:outcomes}),
  oracleBindings,oracleDigest:delivery.canonicalScopeDigest({bindings:oracleBindings})};
 manifest.signedPackageReceipt=attestation.sealPackageAttestation(manifest,{signerId:'recorder_a',privateKey:recorder.privateKey});
 fs.writeFileSync(path.join(pending,'receipt.json'),JSON.stringify(manifest,null,2));
 const digest=delivery.inspectPackage(pending),database=path.join(root,'state.sqlite');
 storeModule.openStore(database).close();
 const policy=path.join(root,'policy.json'),trust=path.join(root,'trust.json'),key=path.join(root,'reviewer.pem');
 const evidenceFile=path.join(root,'evidence-trust.json');
 fs.writeFileSync(evidenceFile,JSON.stringify({version:1,tenantId:scope.tenantId,
  signers:{recorder_a:publicPem(recorder.publicKey)}}),{mode:0o600});
 fs.writeFileSync(policy,JSON.stringify({scope,scopeDigest,pending,destination:path.join(root,'delivered'),storePath:database,evidenceTrustPath:evidenceFile,evidenceMaxAgeMs:3600000}),{mode:0o600});
 fs.writeFileSync(key,reviewer.privateKey.export({format:'pem',type:'pkcs8'}),{mode:0o600});
 fs.writeFileSync(trust,JSON.stringify({
  reviewers:[{id:'reviewer_a',tenantId:scope.tenantId,role:'delivery-reviewer',publicKey:publicPem(reviewer.publicKey)}],
  identityProviders:[{issuer,audience:'qa-client',authorizationEndpoint:issuer+'/authorize',tokenEndpoint:issuer+'/token',
   redirectPort:await freePort(),humanAcr:['urn:human'],keys:[{kid:'issuer-key',publicKey:publicPem(issuerKey.publicKey)}]}],
  reviewerIdentities:[{issuer,subject:'subject-a',tenantId:scope.tenantId,reviewerId:'reviewer_a',
   role:'delivery-reviewer',enabled:true}]
 }),{mode:0o600});
 const script=fileURLToPath(new URL('../scripts/qbe-review-auth.mjs',import.meta.url));
 const command=[process.execPath,script,pending,'approve','en','reviewer_a',key].map(shellQuote).join(' ');
 const child=spawn('script',['-q','-e','-c',command,'/dev/null'],{env:{...process.env,
  NODE_EXTRA_CA_CERTS:cert,QA_DELIVERY_REVIEW_TRUST_PATH:trust,QBE_LOCAL_POLICY:policy},stdio:['pipe','pipe','pipe']});
 t.after(()=>child.kill());
 let output='',errors='',confirmed=false,visited=false,visitError;
 child.stderr.on('data',b=>errors+=b);
 child.stdout.on('data',b=>{
  output+=b.toString();
  if(!confirmed&&output.includes('to continue: ')){confirmed=true;child.stdin.write('approve\n');}
  const url=output.split(/\r?\n/).find(line=>line.startsWith(issuer+'/authorize?'));
  if(url&&!visited){
   visited=true;
   (async()=>{
    const response=await getHttps(url,fs.readFileSync(cert));
    assert.equal(response.statusCode,302);
    const callback=await fetch(response.headers.location);
    assert.equal(callback.status,200);
   })().catch(error=>{visitError=error;child.kill();});
  }
 });
 const code=await new Promise((resolve,reject)=>{child.once('error',reject);child.once('close',resolve);});
 if(visitError)throw visitError;
 assert.equal(code,0,output+'\n'+errors);
 assert.equal(confirmed,true);assert.equal(visited,true);assert.equal(exchanges,1);
 assert.equal(request.prompt,'login');assert.equal(request.code_challenge_method,'S256');
 const store=storeModule.openStore(database);
 try{
  const proof=store.getSignedDeliveryReview(scope,digest);
  assert.equal(proof.payload.decision,'approve');assert.equal(proof.payload.previewSha256,files['premium-en.html']);
  assert.equal(store.getSignedDeliveryReview({...scope,tenantId:'other'},digest),null);
  assert.ok(!output.includes(proof.identityToken));
  const changed=Buffer.from('Changed preview');
  fs.writeFileSync(path.join(pending,'premium-en.html'),changed);
  const manifest=JSON.parse(fs.readFileSync(path.join(pending,'receipt.json'),'utf8'));
  manifest.files['premium-en.html']=sha(changed);
  fs.writeFileSync(path.join(pending,'receipt.json'),JSON.stringify(manifest));
  assert.notEqual(delivery.inspectPackage(pending),digest);
  const options={store,scope,pending,scopeDigest,destination:path.join(root,'delivered')};
  const evidenceTrust=loadReviewEvidenceTrust(evidenceFile,scope.tenantId,3600000);
  assert.throws(()=>reviewDelivery({...options,proof,evidenceTrust}),/SIGNED_PACKAGE|SCOPE_INVALID/);
  assert.throws(()=>publishDelivery(options),/REVIEW_REQUIRED/);
  assert.equal(fs.existsSync(options.destination),false);
 }finally{store.close();}
 // A modified package cannot use the old approval, even with a recomputed hash.
 fs.writeFileSync(path.join(pending,'premium-en.html'),'Synthetic premium-en.html');
 const restored=JSON.parse(fs.readFileSync(path.join(pending,'receipt.json'),'utf8'));
 restored.files['premium-en.html']=files['premium-en.html'];
 fs.writeFileSync(path.join(pending,'receipt.json'),JSON.stringify(restored,null,2));
 assert.equal(delivery.inspectPackage(pending),digest);
 const publishScript=fileURLToPath(new URL('../scripts/qbe-attested-delivery.mjs',import.meta.url));
 const env={...process.env,QA_DELIVERY_REVIEW_TRUST_PATH:trust,QBE_LOCAL_POLICY:policy};
 const wrong=spawnSync(process.execPath,[publishScript,'publish','0'.repeat(64)],{env,encoding:'utf8'});
 assert.notEqual(wrong.status,0);assert.equal(fs.existsSync(path.join(root,'delivered')),false);
 const published=spawnSync(process.execPath,[publishScript,'publish',digest],{env,encoding:'utf8'});
 assert.equal(published.status,0,published.stderr);
 assert.equal(JSON.parse(published.stdout).digest,digest);
 assert.equal(fs.existsSync(pending),false);assert.equal(delivery.inspectPackage(path.join(root,'delivered')),digest);
 const recovered=spawnSync(process.execPath,[publishScript,'recover',digest],{env,encoding:'utf8'});
 assert.equal(recovered.status,0,recovered.stderr);assert.equal(JSON.parse(recovered.stdout).recovered,false);
});
test('review evidence trust rejects other tenants, weak keys, and unsafe policy files',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-review-trust-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'trust.json'),key=generateKeyPairSync('ed25519');
 const config={version:1,tenantId:'tenant_a',signers:{recorder_a:key.publicKey.export({format:'pem',type:'spki'})}};
 fs.writeFileSync(file,JSON.stringify(config),{mode:0o600});
 assert.equal(loadReviewEvidenceTrust(file,'tenant_a',60000).trustedKeys.size,1);
 assert.throws(()=>loadReviewEvidenceTrust(file,'tenant_b',60000),/SIGNED_TRUST_FILE_INVALID/);
 assert.throws(()=>loadReviewEvidenceTrust(file,'tenant_a',86400001),/SIGNED_TRUST_FILE_INVALID/);
 fs.writeFileSync(file,JSON.stringify({...config,signers:{recorder_a:key.privateKey.export({format:'pem',type:'pkcs8'})}}));
 assert.throws(()=>loadReviewEvidenceTrust(file,'tenant_a',60000),/SIGNED_TRUST_FILE_INVALID/);
 fs.chmodSync(file,0o644);
 assert.throws(()=>loadReviewEvidenceTrust(file,'tenant_a',60000),/PRIVATE_TRUST_INVALID/);
});
