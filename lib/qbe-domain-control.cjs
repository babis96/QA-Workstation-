'use strict';
const {createHash,createPrivateKey,createPublicKey,randomBytes,sign,verify}=require('node:crypto');
const {Resolver}=require('node:dns/promises');
const {isIP}=require('node:net');
const {isDeepStrictEqual}=require('node:util');

const fail=()=>{throw Error('DOMAIN_CONTROL_INVALID');};
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const exact=(v,k)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k.slice().sort().join(',');
const canonical=v=>v&&typeof v==='object'&&!Array.isArray(v)?
 Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):Array.isArray(v)?v.map(canonical):v;
const bytes=v=>Buffer.from(JSON.stringify(canonical(v)));
const sha=b=>createHash('sha256').update(b).digest('hex');
function publicEd(key){
 try{const k=key?.type==='public'?key:createPublicKey(key);if(k.asymmetricKeyType!=='ed25519')fail();return k;}
 catch{fail();}
}
function privateEd(key){
 try{const k=key?.type==='private'?key:createPrivateKey(key);if(k.asymmetricKeyType!=='ed25519')fail();return k;}
 catch{fail();}
}
function queryName(domain){
 let u;try{u=new URL(domain);}catch{fail();}
 const host=u.hostname,labels=host.split('.');
 if(u.protocol!=='https:'||u.origin!==domain||u.port||u.username||u.password||isIP(host)||labels.length<2||
  host.length>236||labels.some(p=>!(/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/).test(p)))fail();
 return '_qa-workstation.'+host;
}
function binding(scope,draft){
 if(!exact(scope,['tenantId','orderId','runId'])||!Object.values(scope).every(id)||
  !draft||!digest(draft.digest)||!Number.isSafeInteger(draft.revision)||draft.revision<1)fail();
 return {scope:{tenantId:scope.tenantId,orderId:scope.orderId,runId:scope.runId},
  domain:draft.domain,digest:draft.digest,revision:draft.revision,queryName:queryName(draft.domain)};
}
function checkChallenge(challenge,scope,draft,signerId,key,at){
 if(!exact(challenge,['payload','signature'])||!exact(challenge.payload,
  ['version','method','scope','domain','digest','revision','queryName','token','signerId','issuedAt','expiresAt']))fail();
 const p=challenge.payload,b=binding(scope,draft);
 if(p.version!==1||p.method!=='dns-txt-v1'||!id(signerId)||p.signerId!==signerId||
  !isDeepStrictEqual({scope:p.scope,domain:p.domain,digest:p.digest,revision:p.revision,queryName:p.queryName},b)||
  typeof p.token!=='string'||!/^qa-workstation-v1=[a-f0-9]{64}$/.test(p.token)||
  ![p.issuedAt,p.expiresAt,at].every(Number.isSafeInteger)||p.issuedAt<0||p.issuedAt>at||
  p.expiresAt<=at||p.expiresAt<=p.issuedAt||p.expiresAt-p.issuedAt>86400000||
  typeof challenge.signature!=='string')fail();
 const sig=Buffer.from(challenge.signature,'base64');
 if(sig.length!==64||sig.toString('base64')!==challenge.signature||
  !verify(null,bytes(p),publicEd(key),sig))fail();
 return p;
}
function issueDomainChallenge({scope,draft,signerId,privateKey,now=Date.now(),ttlMs=3600000}){
 if(!id(signerId)||!Number.isSafeInteger(now)||now<0||!Number.isSafeInteger(ttlMs)||
  ttlMs<1000||ttlMs>86400000||!Number.isSafeInteger(now+ttlMs))fail();
 const payload={version:1,method:'dns-txt-v1',...binding(scope,draft),signerId,
  token:'qa-workstation-v1='+randomBytes(32).toString('hex'),issuedAt:now,expiresAt:now+ttlMs};
 return {payload,signature:sign(null,bytes(payload),privateEd(privateKey)).toString('base64')};
}
// The trusted verifier issues a challenge, then resolves the exact TXT name.
// Only the matching token is retained, never unrelated DNS records.
async function verifyDomainChallenge({scope,draft,signerId,privateKey,challenge,resolver,now=Date.now}){
 const key=privateEd(privateKey),p=checkChallenge(challenge,scope,draft,signerId,createPublicKey(key),now());
 const dns=resolver??new Resolver({timeout:2000,tries:2});
 let records;try{records=await dns.resolveTxt(p.queryName);}catch{throw Error('DOMAIN_DNS_UNAVAILABLE');}
 if(!Array.isArray(records)||records.length>256||!records.some(r=>Array.isArray(r)&&
  r.every(s=>typeof s==='string')&&r.join('')===p.token))throw Error('DOMAIN_DNS_CHALLENGE_MISSING');
 const observedAt=now();
 checkChallenge(challenge,scope,draft,signerId,createPublicKey(key),observedAt);
 const domainSource=bytes({version:1,method:'dns-txt-v1',challenge,observedAt,answer:p.token});
 const payload={scope:{...scope},digest:draft.digest,domain:draft.domain,revision:draft.revision,
  issuedAt:observedAt,expiresAt:Math.min(p.expiresAt,observedAt+600000),actorId:signerId,decision:'verified',sourceSha256:sha(domainSource)};
 return {domainSource,domainProof:{payload,signature:sign(null,bytes(payload),key).toString('base64')}};
}
// Admission and historical verification require both a trusted signed proof
// and its signed, scoped challenge. DNS is not queried again for old history.
function validateDomainSource(source,proof,key){
 if(!Buffer.isBuffer(source)||!source.length||source.length>16384||!proof||
  proof.sourceSha256!==sha(source))fail();
 let record;try{record=JSON.parse(source.toString('utf8'));}catch{fail();}
 if(!exact(record,['version','method','challenge','observedAt','answer'])||
  !bytes(record).equals(source)||record.version!==1||record.method!=='dns-txt-v1'||
  !Number.isSafeInteger(record.observedAt)||record.observedAt>proof.issuedAt)fail();
 const p=checkChallenge(record.challenge,proof.scope,proof,proof.actorId,key,record.observedAt);
 if(record.answer!==p.token||proof.expiresAt>p.expiresAt||proof.expiresAt<=proof.issuedAt||
  proof.issuedAt-record.observedAt>5000||proof.expiresAt-proof.issuedAt>600000)fail();
 return true;
}
module.exports={issueDomainChallenge,verifyDomainChallenge,validateDomainSource};
