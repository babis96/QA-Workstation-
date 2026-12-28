'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const http=require('node:http');
const {generateKeyPairSync,sign,createHash}=require('node:crypto');
const {authenticateReview}=require('../lib/qbe-review-oidc.cjs');
const {reviewIdentityNonce,verifyReviewIdentity}=require('../lib/qbe-review-identity.cjs');
const b64=v=>Buffer.from(JSON.stringify(v)).toString('base64url');
const sha=v=>createHash('sha256').update(v).digest('base64url');
async function providerFixture(t){
 const issuer=generateKeyPairSync('ed25519'),reviewer=generateKeyPairSync('ed25519');
 let request=null,exchanges=0,mode='ok';
 const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,'http://127.0.0.1');
  if(url.pathname==='/authorize'){
   request=Object.fromEntries(url.searchParams);
   if(request.response_type!=='code'||request.code_challenge_method!=='S256'||request.prompt!=='login'){
    res.writeHead(400).end();return;
   }
   const redirect=new URL(request.redirect_uri);
   redirect.searchParams.set('state',request.state);redirect.searchParams.set('code','one-use-code');
   redirect.searchParams.set('iss',provider.issuer);
   res.writeHead(302,{location:redirect.href}).end();return;
  }
  if(url.pathname!=='/token'||req.method!=='POST'){res.writeHead(404).end();return;}
  let body='';for await(const chunk of req)body+=chunk;
  const form=new URLSearchParams(body);exchanges++;
  if(!request||exchanges!==1||form.get('code')!=='one-use-code'||
   form.get('redirect_uri')!==request.redirect_uri||form.get('client_id')!==provider.audience||
   sha(form.get('code_verifier'))!==request.code_challenge||mode==='failed'){
   res.writeHead(400).end();return;
  }
  const now=Math.floor(Date.now()/1000),claims={iss:provider.issuer,sub:'subject-1',aud:provider.audience,
   acr:'urn:human',nonce:request.nonce,iat:now,auth_time:now,exp:now+300};
  const input=b64({alg:'EdDSA',kid:'id-key',typ:'JWT'})+'.'+b64(claims);
  const id_token=input+'.'+sign(null,Buffer.from(input),issuer.privateKey).toString('base64url');
  res.writeHead(200,{'content-type':'application/json'}).end(JSON.stringify({id_token,access_token:'discarded'}));
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>server.close());
 const base='http://127.0.0.1:'+server.address().port;
 const provider={issuer:base,audience:'qa-delivery',authorizationEndpoint:base+'/authorize',
  tokenEndpoint:base+'/token',redirectPort:0,humanAcr:['urn:human'],
  keys:[{kid:'id-key',publicKey:issuer.publicKey.export({format:'pem',type:'spki'})}]};
 const trust={identityProviders:[provider],reviewerIdentities:[{issuer:base,subject:'subject-1',
  tenantId:'tenant_a',reviewerId:'reviewer_a',role:'delivery-reviewer',enabled:true}]};
 return {provider,trust,reviewer,request:()=>request,exchanges:()=>exchanges,fail:()=>mode='failed'};
}
test('OIDC authorization code with PKCE authenticates the exact review',async t=>{
 const f=await providerFixture(t);
 const payload={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},reviewerId:'reviewer_a',
  decision:'approve',digest:'a'.repeat(64),scopeDigest:'b'.repeat(64),previewLanguage:'en',
  previewSha256:'c'.repeat(64),reviewNonce:'d'.repeat(64),expiresAt:Date.now()+600000};
 const token=await authenticateReview(f.provider,payload,{allowLoopback:true,timeoutMs:10000,
  onAuthorizationUrl:async url=>{
   const request=new URL(url),bad=new URL(request.searchParams.get('redirect_uri'));
   bad.searchParams.set('state','wrong');bad.searchParams.set('code','bad');
   assert.equal((await fetch(bad)).status,400);
   const response=await fetch(url);assert.equal(response.status,200);
  }});
 payload.issuedAt=Date.now();
 assert.equal(f.request().nonce,reviewIdentityNonce(payload));
 assert.equal(f.request().max_age,'300');assert.equal(f.exchanges(),1);
 assert.equal(verifyReviewIdentity(token,payload,f.trust,f.reviewer.publicKey).subject,'subject-1');
 assert.throws(()=>verifyReviewIdentity(token,{...payload,decision:'reject'},f.trust,f.reviewer.publicKey),/IDENTITY_INVALID/);
});
test('OIDC rejects insecure endpoints by default and failed exchanges',async t=>{
 const f=await providerFixture(t);
 await assert.rejects(authenticateReview(f.provider,{}, {onAuthorizationUrl:()=>{}}),/CONFIGURATION_INVALID/);
 f.fail();
 await assert.rejects(authenticateReview(f.provider,{}, {allowLoopback:true,timeoutMs:10000,
  onAuthorizationUrl:url=>fetch(url)}),/EXCHANGE_FAILED/);
 assert.equal(f.exchanges(),1);
});
test('OIDC times out and releases its loopback listener without a response',async t=>{
 const f=await providerFixture(t);
 await assert.rejects(authenticateReview(f.provider,{}, {allowLoopback:true,timeoutMs:100,
  onAuthorizationUrl:()=>{}}),/TIMEOUT/);
 assert.equal(f.exchanges(),0);
});
