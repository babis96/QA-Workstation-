'use strict';
// Separate opt-in channel. The fixture gateway remains loopback-only.
const crypto=require('node:crypto');
const dns=require('node:dns/promises');
const https=require('node:https');
const net=require('node:net');
const path=require('node:path');
const {assertPrivatePath,readPrivateTrustJson}=require('./qbe-private-path.cjs');
const {draftIntake}=require('./qbe-intake.cjs');
const {verifyAcceptance,signingBytes}=require('./qbe-intake-consent.cjs');
const {openHostStopStore}=require('./qbe-host-stop.cjs');
const {createFixtureStopMonitor}=require('./fixture-stop-monitor.cjs');
const {withStagingSecret}=require('./staging-secret-store.cjs');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&
 Object.keys(v).sort().join(',')===keys.slice().sort().join(',');
const fail=code=>{throw Error(code);};
const hex=(s,n)=>typeof s==='string'&&new RegExp('^[a-f0-9]{'+n+'}$').test(s);
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const excluded4=new net.BlockList();
for(const [ip,bits] of [
 ['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],
 ['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],
 ['192.88.99.0',24],['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],
 ['203.0.113.0',24],['224.0.0.0',4],['240.0.0.0',4]])excluded4.addSubnet(ip,bits,'ipv4');
const global6=new net.BlockList(),excluded6=new net.BlockList();
global6.addSubnet('2000::',3,'ipv6');
for(const [ip,bits] of [['2001::',23],['2001:db8::',32],['2002::',16],['3fff::',20]])
 excluded6.addSubnet(ip,bits,'ipv6');
function publicAddress(value){
 if(typeof value!=='string')return false;
 const family=net.isIP(value);
 return family===4?!excluded4.check(value,'ipv4'):
  family===6&&global6.check(value,'ipv6')&&!excluded6.check(value,'ipv6');
}
function stagingOrigin(value){
 let u;try{u=new URL(value);}catch{fail('STAGING_ORIGIN_INVALID');}
 if(u.protocol!=='https:'||u.port||u.username||u.password||u.origin!==value||
  net.isIP(u.hostname)||!u.hostname.includes('.')||
  /(?:^|\.)(?:localhost|local|internal|test|invalid|example)$/.test(u.hostname))
  fail('STAGING_ORIGIN_INVALID');
 return u;
}
function authorize(bundle,now){
 if(!exact(bundle,['scope','intake','revision','acceptance','grant'])||
  !exact(bundle.scope,['tenantId','orderId','runId'])||!Object.values(bundle.scope).every(id)||
  !exact(bundle.acceptance,['representative','domainProof','domainSourceBase64']))
  fail('STAGING_BUNDLE_INVALID');
 const draft=draftIntake(bundle.intake,bundle.revision);
 if(draft.environment!=='staging')fail('STAGING_SCOPE_INVALID');
 const root=stagingOrigin(draft.domain);
 for(const value of draft.urls){
  const u=new URL(value);
  if(u.origin!==root.origin||u.username||u.password||u.search||u.hash||u.href!==value)
   fail('STAGING_SCOPE_INVALID');
 }
 const b64=bundle.acceptance.domainSourceBase64;
 if(typeof b64!=='string'||b64.length>24000)fail('STAGING_ACCEPTANCE_INVALID');
 const domainSource=Buffer.from(b64,'base64');
 if(domainSource.toString('base64')!==b64)fail('STAGING_ACCEPTANCE_INVALID');
 const accepted=verifyAcceptance(bundle.scope,draft,{representative:bundle.acceptance.representative,
  domainProof:bundle.acceptance.domainProof,domainSource},now);
 const grant=bundle.grant,p=grant?.payload;
 if(!exact(grant,['payload','signature'])||!exact(p,['version','method','scope','domain',
  'draftDigest','revision','domainProofSha256','consentSha256','actorId','nonce','issuedAt','expiresAt','limits'])||
  p.version!==1||p.method!=='staging-readonly-v1'||!exact(p.scope,['tenantId','orderId','runId'])||
  !['tenantId','orderId','runId'].every(k=>p.scope[k]===bundle.scope[k])||
  p.domain!==draft.domain||p.draftDigest!==draft.digest||p.revision!==draft.revision||
  p.domainProofSha256!==accepted.domainProofSha256||p.consentSha256!==accepted.consentSha256||
  !id(p.actorId)||p.actorId===bundle.acceptance.domainProof.payload.actorId||
  p.actorId===accepted.representativeId||!hex(p.nonce,32)||
  ![p.issuedAt,p.expiresAt,now].every(Number.isSafeInteger)||p.issuedAt>now||p.expiresAt<=now||
  p.issuedAt<Math.max(bundle.acceptance.domainProof.payload.issuedAt,bundle.acceptance.representative.payload.issuedAt)||
  p.expiresAt<=p.issuedAt||p.expiresAt-p.issuedAt>600000||p.expiresAt>accepted.expiresAt||
  !exact(p.limits,['requests','bytes','durationMs'])||
  !Number.isSafeInteger(p.limits.requests)||p.limits.requests<draft.urls.length||p.limits.requests>30||
  !Number.isSafeInteger(p.limits.bytes)||p.limits.bytes<1||p.limits.bytes>8388608||
  !Number.isSafeInteger(p.limits.durationMs)||p.limits.durationMs<1000||p.limits.durationMs>60000||
  typeof grant.signature!=='string')fail('STAGING_GRANT_INVALID');
 const trust=readPrivateTrustJson(process.env.QBE_INTAKE_TRUST_PATH);
 const enrolled=(signerId,role)=>(trust.signers||[]).filter(s=>s.id===signerId&&s.role===role&&
  s.tenantId===bundle.scope.tenantId&&s.domain===draft.domain);
 const actors=enrolled(p.actorId,'staging-execution-approver');
 const verifier=enrolled(bundle.acceptance.domainProof.payload.actorId,'domain-verifier');
 const representative=enrolled(accepted.representativeId,'authorized-representative');
 if(actors.length!==1||verifier.length!==1||representative.length!==1)
  fail('STAGING_APPROVER_UNTRUSTED');
 let valid=false;
 try{
  const key=crypto.createPublicKey(actors[0].publicKey),sig=Buffer.from(grant.signature,'base64');
  const publicBytes=k=>k.export({format:'der',type:'spki'});
  const keyBytes=publicBytes(key);
  // Separate roles require separate enrolled identities and public keys.
  const domainKey=crypto.createPublicKey(verifier[0].publicKey);
  const representativeKey=crypto.createPublicKey(representative[0].publicKey);
  const independent=verifier[0].id!==representative[0].id&&
   domainKey.asymmetricKeyType==='ed25519'&&representativeKey.asymmetricKeyType==='ed25519'&&
   !publicBytes(domainKey).equals(publicBytes(representativeKey))&&
   [domainKey,representativeKey].every(k=>!keyBytes.equals(publicBytes(k)));
  valid=independent&&key.asymmetricKeyType==='ed25519'&&sig.length===64&&sig.toString('base64')===grant.signature&&
   crypto.verify(null,signingBytes(p),key,sig);
 }catch{}
 if(!valid)fail('STAGING_GRANT_SIGNATURE_INVALID');
 return {draft,grant:p};
}
// Use only on the independently enrolled approver's protected host.
// The caller must obtain an explicit approval before invoking this signer.
function issueAuthorizedStagingGrant(base,{actorId,privateKey,limits,ttlMs=300000,now=Date.now()}){
 if(!exact(base,['scope','intake','revision','acceptance'])||!id(actorId)||
  !Number.isSafeInteger(now)||!Number.isSafeInteger(ttlMs)||ttlMs<1000||ttlMs>600000)
  fail('STAGING_GRANT_INVALID');
 const draft=draftIntake(base.intake,base.revision),b64=base.acceptance?.domainSourceBase64;
 if(typeof b64!=='string'||b64.length>24000)fail('STAGING_ACCEPTANCE_INVALID');
 const source=Buffer.from(b64,'base64');
 if(source.toString('base64')!==b64)fail('STAGING_ACCEPTANCE_INVALID');
 const accepted=verifyAcceptance(base.scope,draft,{representative:base.acceptance.representative,
  domainProof:base.acceptance.domainProof,domainSource:source},now);
 const payload={version:1,method:'staging-readonly-v1',scope:base.scope,domain:draft.domain,
  draftDigest:draft.digest,revision:draft.revision,domainProofSha256:accepted.domainProofSha256,
  consentSha256:accepted.consentSha256,actorId,nonce:crypto.randomBytes(16).toString('hex'),
  issuedAt:now,expiresAt:Math.min(now+ttlMs,accepted.expiresAt),limits};
 let signature;
 try{signature=crypto.sign(null,signingBytes(payload),privateKey).toString('base64');}
 catch{fail('STAGING_SIGNING_KEY_INVALID');}
 const bundle={...base,grant:{payload,signature}};
 authorize(bundle,now); // Also checks enrollment, key match, limits and exact scope.
 return bundle;
}
function pinAddresses(records){
 if(!Array.isArray(records)||!records.length||records.length>16||
  records.some(r=>!r||![4,6].includes(r.family)||net.isIP(r.address)!==r.family||!publicAddress(r.address)))
  fail('STAGING_DNS_NOT_PUBLIC');
 return records.map(({address,family})=>({address,family}));
}
async function bounded(promise,ms,signal){
 let timer,abort;
 try{return await Promise.race([promise,new Promise((_,reject)=>{
  timer=setTimeout(()=>reject(Error('STAGING_TIMEOUT')),ms);
  if(signal){
   abort=()=>reject(Error('STAGING_EXECUTION_STOPPED'));
   signal.addEventListener('abort',abort,{once:true});
   if(signal.aborted)abort();
  }
 })]);}finally{clearTimeout(timer);if(abort)signal.removeEventListener('abort',abort);}
}
// No redirect handling, credentials, cookies, proxy or connection reuse.
// The TLS hostname remains the approved host and lookup returns only the pinned address.
function requestHttps(url,addresses,{maxBytes,timeoutMs,signal,authorization}){
 const u=new URL(url),pin=pinAddresses(addresses)[0];
 return new Promise((resolve,reject)=>{
  const req=https.request(u,{method:'GET',agent:false,servername:u.hostname,
   family:pin.family,autoSelectFamily:false,rejectUnauthorized:true,
   lookup:(host,_options,callback)=>host===u.hostname?callback(null,pin.address,pin.family):
    callback(Error('STAGING_DNS_HOST_MISMATCH')),
   signal:AbortSignal.any([AbortSignal.timeout(timeoutMs),signal]),headers:{accept:'text/html,application/json;q=0.9,*/*;q=0.1',
    'user-agent':'QA-Workstation-Staging/1',...(authorization?{authorization}:{})}},res=>{
    const hash=crypto.createHash('sha256');let bytes=0;
    res.on('data',chunk=>{
     bytes+=chunk.length;
     if(bytes>maxBytes){res.destroy(Error('STAGING_BYTE_LIMIT'));return;}
     hash.update(chunk);
    });
    res.on('error',reject);
    res.on('end',()=>resolve({status:res.statusCode,bytes,sha256:hash.digest('hex'),
     headers:{hsts:!!res.headers['strict-transport-security'],
      nosniff:!!res.headers['x-content-type-options'],csp:!!res.headers['content-security-policy']}}));
   });
  req.on('error',reject);req.end();
 });
}
async function runAuthorizedStaging(input,options={}){
 const stopPath=process.env.QBE_STAGING_STOP_STORE;
 if(!stopPath)fail('STAGING_STOP_STORE_REQUIRED');
 const store=openHostStopStore(stopPath),stop=createFixtureStopMonitor(store);
 try{
  stop.check();
  return await runStagingWithStop(input,options,stop);
 }catch(error){
  if(error.message==='QBE_EXECUTION_STOPPED')fail('STAGING_EXECUTION_STOPPED');
  throw error;
 }finally{stop.close();store.close();}
}
async function runStagingWithStop(input,{journalDir,resolve=defaultResolve,
 request=requestHttps,now=Date.now}={},stop){
 // Snapshot input so mutation cannot broaden a signed scope while a run is in progress.
 const encoded=JSON.stringify(input);
 if(!encoded||Buffer.byteLength(encoded)>65536)fail('STAGING_BUNDLE_INVALID');
 const bundle=JSON.parse(encoded),start=now();
 const {draft,grant}=authorize(bundle,start);
 stop.check();
 const dir=assertPrivatePath(journalDir);
 const {writePrivateJson}=await import('./private-record-store.mjs');
 const grantId=sha(signingBytes([bundle.scope.tenantId,grant.actorId,grant.nonce]));
 try{writePrivateJson(path.join(dir,'staging-grant-'+grantId+'.json'),
  {version:1,grantId,scope:bundle.scope,consumedAt:start});}
 catch(error){if(error.message==='PRIVATE_RECORD_EXISTS')fail('STAGING_GRANT_REPLAY');throw error;}
 const observations=[];let used=0,stopped=null;
 const deadline=Math.min(start+grant.limits.durationMs,grant.expiresAt);
 for(const url of draft.urls){
  if(stopped){observations.push({url,status:'blocked',reason:stopped});continue;}
  try{
   const remaining=()=>Math.min(deadline-now(),60000);
   if(remaining()<1||used>=grant.limits.bytes)fail('STAGING_BUDGET_EXHAUSTED');
   stop.check();authorize(bundle,now()); // Recheck expiry and current trust before each request.
   const addresses=pinAddresses(await bounded(resolve(new URL(url).hostname),remaining(),stop.signal));
   stop.check();
   authorize(bundle,now());
   if(remaining()<1)fail('STAGING_TIMEOUT');
   const transport=authorization=>bounded(request(url,addresses,{maxBytes:Math.min(1048576,grant.limits.bytes-used),
    timeoutMs:remaining(),signal:stop.signal,...(authorization?{authorization}:{})}),remaining(),stop.signal);
   let result;
   if(draft.secretReference){
    const context=()=>({reference:draft.secretReference,scope:bundle.scope,origin:draft.domain,now:now()});
    result=await withStagingSecret(context(),async authorization=>{
     const digest=sha(authorization),observed=await transport(authorization);
     await withStagingSecret(context(),current=>{if(sha(current)!==digest)fail('STAGING_SECRET_CHANGED');});
     return observed;
    });
   }else result=await transport();
   stop.check();
   authorize(bundle,now()); // Do not accept evidence after revocation or expiry.
   if(now()>deadline)fail('STAGING_TIMEOUT');
   if(!result||!Number.isInteger(result.status)||result.status<100||result.status>599||
    !Number.isSafeInteger(result.bytes)||result.bytes<0||result.bytes>Math.min(1048576,grant.limits.bytes-used)||
    !hex(result.sha256,64)||!exact(result.headers,['hsts','nosniff','csp'])||
    !Object.values(result.headers).every(v=>typeof v==='boolean'))fail('STAGING_RESPONSE_INVALID');
   used+=result.bytes;
   if(result.status>=300&&result.status<400)fail('STAGING_REDIRECT_BLOCKED');
   observations.push({url,status:'observed',http:result.status,bytes:result.bytes,sha256:result.sha256,headers:result.headers});
   if([401,403,429].includes(result.status))stopped='STAGING_ACCESS_STOPPED';
  }catch(error){
   stopped=stop.isStopped()?'STAGING_EXECUTION_STOPPED':
    /^STAGING_[A-Z_]+$/.test(error.message)?error.message:'STAGING_TRANSPORT_FAILED';
   observations.push({url,status:'blocked',reason:stopped});
  }
 }
 return {version:1,method:'staging-readonly-v1',scope:bundle.scope,domain:draft.domain,
  draftDigest:draft.digest,grantId,startedAt:start,finishedAt:now(),bytes:used,
  testDouble:resolve!==defaultResolve||request!==requestHttps||now!==Date.now,
  complete:!stopped&&observations.every(o=>o.status==='observed'),
  observations,deliveryAuthorized:false};
}
function defaultResolve(host){return dns.lookup(host,{all:true,verbatim:true});}
module.exports={publicAddress,pinAddresses,authorize,issueAuthorizedStagingGrant,runAuthorizedStaging};
