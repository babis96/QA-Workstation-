'use strict';
const DAY=86400000;
function planRecurring({state,scope,nextDue,now,previousDigest}){
 if(!['fixture-active','paused','payment-failed','cancelled'].includes(state)||!Number.isSafeInteger(now)||!Number.isSafeInteger(nextDue))throw Error('invalid_recurring_policy');
 const digest=canonicalScopeDigest(scope);
 const changed=previousDigest!==undefined&&previousDigest!==digest;
 return {scopeDigest:digest,changed,due:state==='fixture-active'&&!changed&&now>=nextDue,alert:changed?'scope_review_required':state==='payment-failed'?'payment_review_required':null,liveAuthorized:false,chargeAllowed:false,sendAllowed:false};
}
function retentionDecision({createdAt,now,days,legalHold=false}){
 if(!Number.isSafeInteger(createdAt)||!Number.isSafeInteger(now)||!Number.isSafeInteger(days)||days<1||days>90||createdAt>now||typeof legalHold!=='boolean')throw Error('invalid_retention_policy');
 return {expired:now-createdAt>=days*DAY,deleteEligible:!legalHold&&now-createdAt>=days*DAY};
}

// Consent for the local fixture scheduler only. Trust is provisioned separately.
const {createPublicKey,verify,createHash}=require('node:crypto');
const {isDeepStrictEqual}=require('node:util');
const {readPrivateTrustJson}=require('./qbe-private-path.cjs');
const {canonicalScopeDigest}=require('./qbe-delivery.cjs');
const {signingBytes}=require('./qbe-intake-consent.cjs');
const terms=Object.freeze({version:1,mode:'fixture',intervalDays:30,costCents:0,currency:'EUR',cancelBeforeRun:true});
const id=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(x);
const hex=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const keys=(value,names)=>value&&typeof value==='object'&&!Array.isArray(value)&&
 Object.keys(value).sort().join(',')===[...names].sort().join(',');
const fail=()=>{throw Error('RECURRING_CONSENT_INVALID');};
function verifyRecurringConsent(proof,scope,config,trust,now=Date.now()){
 const p=proof?.payload;
 if(!scope||![scope.tenantId,scope.orderId,scope.runId].every(id)||!keys(proof,['payload','signature'])||
  !keys(p,['version','decision','scope','configDigest','terms','firstDue','issuedAt','expiresAt','actorId'])||
  p.version!==1||p.decision!=='subscribe'||!keys(p.scope,['tenantId','orderId'])||
  p.scope.tenantId!==scope.tenantId||p.scope.orderId!==scope.orderId||!id(p.actorId)||
  !isDeepStrictEqual(p.terms,terms)||!hex(p.configDigest)||
  ![now,p.firstDue,p.issuedAt,p.expiresAt].every(n=>Number.isSafeInteger(n)&&n>=0)||
  p.issuedAt>now||p.expiresAt<=now||p.firstDue>=p.expiresAt||
  typeof proof.signature!=='string'||proof.signature.length!==88||!/^[A-Za-z0-9+/]{86}==$/.test(proof.signature))fail();
 let target;
 try{target=new URL(config.target);}catch{fail();}
 if(!['http:','https:'].includes(target.protocol)||!['127.0.0.1','[::1]'].includes(target.hostname)||
  target.username||target.password||target.search||target.hash||target.href!==config.target||
  p.configDigest!==canonicalScopeDigest(config))fail();
 const actors=Array.isArray(trust?.actors)?trust.actors.filter(a=>a.id===p.actorId&&
  a.role==='fixture-recurring-representative'&&a.tenantId===scope.tenantId&&a.orderId===scope.orderId):[];
 if(actors.length!==1)throw Error('RECURRING_SIGNER_UNTRUSTED');
 const sig=Buffer.from(proof.signature,'base64');
 let valid=false;
 try{const key=createPublicKey(actors[0].publicKey);valid=key.asymmetricKeyType==='ed25519'&&
  sig.length===64&&sig.toString('base64')===proof.signature&&verify(null,signingBytes(p),key,sig);}catch{}
 if(!valid)throw Error('RECURRING_SIGNATURE_INVALID');
 return {configDigest:p.configDigest,firstDue:p.firstDue,expiresAt:p.expiresAt,actorId:p.actorId,terms:{...terms}};
}
function loadRecurringConsent(policy,config,now=Date.now()){
 if(!policy?.recurringConsentPath||!process.env.QBE_RECURRING_TRUST_PATH)throw Error('RECURRING_CONSENT_REQUIRED');
 const proof=readPrivateTrustJson(policy.recurringConsentPath);
 const trust=readPrivateTrustJson(process.env.QBE_RECURRING_TRUST_PATH);
 return verifyRecurringConsent(proof,policy.scope,config,trust,now);
}
function recurringRunId(scope,configDigest,due){
 if(!scope||![scope.tenantId,scope.orderId].every(id)||!hex(configDigest)||
  !Number.isSafeInteger(due)||due<0)fail();
 const hash=createHash('sha256').update(JSON.stringify([scope.tenantId,scope.orderId,configDigest,due])).digest('hex');
 return 'rec_'+hash.slice(0,48);
}
module.exports={planRecurring,retentionDecision,terms,verifyRecurringConsent,loadRecurringConsent,recurringRunId};
