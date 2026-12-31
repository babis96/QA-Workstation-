'use strict';
const {isDeepStrictEqual}=require('node:util');
const {draftIntake}=require('./qbe-intake.cjs');
const {createHash,createPublicKey,verify}=require('node:crypto');
const {readPrivateTrustJson}=require('./qbe-private-path.cjs');
const {validateDomainSource}=require('./qbe-domain-control.cjs');

const id=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v);
function requireHistory(ok,code){if(!ok)throw Error('INTAKE_HISTORY_'+code);}

// This verifier implements the signed history checks independently of the
// admission functions. The payload schema permits only strings, integers and
// the three string scope fields, so canonical JSON is unambiguous.
function signedBytes(payload){
 const ordered=Object.fromEntries(Object.keys(payload).sort().map(key=>[key,
  key==='scope'?Object.fromEntries(Object.keys(payload.scope).sort().map(k=>[k,payload.scope[k]])):payload[key]]));
 return Buffer.from(JSON.stringify(ordered));
}
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const canonical=v=>v&&typeof v==='object'&&!Array.isArray(v)?
 Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):Array.isArray(v)?v.map(canonical):v;
function checkProof(proof,scope,draft,decision,role,at){
 const p=proof?.payload;
 if(!proof||Object.keys(proof).sort().join(',')!=='payload,signature'||!p||
  Object.keys(p).sort().join(',')!=='actorId,decision,digest,domain,expiresAt,issuedAt,revision,scope,sourceSha256'||
  !p.scope||Object.keys(p.scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>p.scope[k]===scope[k])||
  p.decision!==decision||p.digest!==draft.digest||p.domain!==draft.domain||p.revision!==draft.revision||
  !id(p.actorId)||!Number.isSafeInteger(p.issuedAt)||!Number.isSafeInteger(p.expiresAt)||
  p.issuedAt>at||p.expiresAt<=at||p.expiresAt<=p.issuedAt||
  typeof p.sourceSha256!=='string'||!/^[a-f0-9]{64}$/.test(p.sourceSha256)||
  typeof proof.signature!=='string'||!/^[A-Za-z0-9+/]{86}==$/.test(proof.signature))
  throw Error('INTAKE_PROOF_SCOPE_INVALID');
 const file=process.env.QBE_INTAKE_TRUST_PATH;
 if(!file)throw Error('INTAKE_TRUST_REQUIRED');
 const trust=readPrivateTrustJson(file);
 const matches=Array.isArray(trust.signers)?trust.signers.filter(s=>s.id===p.actorId&&s.role===role&&
  s.tenantId===scope.tenantId&&s.domain===draft.domain):[];
 if(matches.length!==1)throw Error('INTAKE_SIGNER_UNTRUSTED');
 let valid=false;
 try{
  const key=createPublicKey(matches[0].publicKey),signature=Buffer.from(proof.signature,'base64');
  valid=key.asymmetricKeyType==='ed25519'&&signature.length===64&&
   signature.toString('base64')===proof.signature&&verify(null,signedBytes(p),key,signature);
 }catch{}
 if(!valid)throw Error('INTAKE_SIGNATURE_INVALID');
 return p;
}
function historicalAcceptance(scope,draft,proofs,source,at,scopeDigest){
 if(!Buffer.isBuffer(source)||!source.length||source.length>1000000)throw Error('INTAKE_DOMAIN_SOURCE_REQUIRED');
 const domain=checkProof(proofs.domain,scope,draft,'verified','domain-verifier',at);
 if(domain.sourceSha256!==sha(source))throw Error('INTAKE_DOMAIN_SOURCE_MISMATCH');
 const signers=readPrivateTrustJson(process.env.QBE_INTAKE_TRUST_PATH).signers;
 const actors=signers.filter(a=>a.id===domain.actorId&&a.role==='domain-verifier'&&
  a.tenantId===scope.tenantId&&a.domain===draft.domain);
 requireHistory(actors.length===1,'DOMAIN_SIGNER');
 validateDomainSource(source,domain,actors[0].publicKey);
 const consent=checkProof(proofs.representative,scope,draft,'accept','authorized-representative',at);
 const consentSource=scopeDigest===undefined?domain:{domainProof:domain,scopeDigest};
 if(consent.sourceSha256!==sha(Buffer.from(JSON.stringify(canonical(consentSource)))))throw Error('INTAKE_CONSENT_DOMAIN_MISMATCH');
 return {kind:'accepted',at,expiresAt:Math.min(domain.expiresAt,consent.expiresAt),
  digest:draft.digest,revision:draft.revision,domainProofSha256:sha(signedBytes(domain)),
  representativeId:consent.actorId,consentSha256:sha(signedBytes(consent))};
}
function historicalRevocation(scope,draft,proof,at){
 const p=checkProof(proof,scope,draft,'revoke','authorized-representative',at);
 return {kind:'revoked',at,digest:draft.digest,revision:draft.revision,
  representativeId:p.actorId,proofSha256:sha(signedBytes(p))};
}

// Rebuild historical decisions from retained signatures and separately
// supplied source bytes. This function never grants execution permission.
function verifyIntakeHistory(scope,state,domainSources,{now=Date.now()}={}){
 requireHistory(scope&&Object.keys(scope).sort().join(',')==='orderId,runId,tenantId'&&
  ['tenantId','orderId','runId'].every(k=>id(scope[k])),'SCOPE');
 requireHistory(Number.isSafeInteger(now)&&now>=0&&domainSources instanceof Map&&state&&
  state.kind==='order-intake'&&Array.isArray(state.revisions)&&state.revisions.length>0&&
  state.revisions.length<=100&&Array.isArray(state.events??[])&&(state.events??[]).length<=200,'RECORD');
 const drafts=state.revisions;
 for(const [index,draft] of drafts.entries()){
  requireHistory(draft&&draft.revision===index+1,'REVISION');
  const input={domain:draft.domain,urls:draft.urls,skus:draft.skus,journeys:draft.journeys,
   language:draft.language,currency:draft.currency,environment:draft.environment,retests:draft.retests};
  if(draft.secretReference!==null)input.secretReference=draft.secretReference;
  let rebuilt;
  try{rebuilt=draftIntake(input,index+1);}catch{throw Error('INTAKE_HISTORY_REVISION');}
  requireHistory(isDeepStrictEqual(draft,rebuilt),'REVISION');
 }
 let lastRevision=0,lastAt=0,decision=null,accepted=0,revoked=0;
 for(const event of state.events??[]){
  requireHistory(event&&Number.isSafeInteger(event.revision)&&event.revision>=lastRevision&&
   event.revision>=1&&event.revision<=drafts.length&&Number.isSafeInteger(event.at)&&
   event.at>=lastAt&&event.at<=now,'EVENT_ORDER');
  const draft=drafts[event.revision-1],proofs=event.signedProofs;
  requireHistory(proofs&&typeof proofs==='object','EVIDENCE_REQUIRED');
  let expected;
  if(event.kind==='accepted'){
   requireHistory(event.revision>lastRevision,'EVENT_ORDER');
   requireHistory(Object.keys(proofs).sort().join(',')==='domain,representative','EVIDENCE_REQUIRED');
   const source=domainSources.get(event.revision);
   expected=historicalAcceptance(scope,draft,proofs,source,event.at);
   expected.dueAt=new Date(expected.at+draft.deadline.targetHours*3600000).toISOString();
   accepted++;decision='accepted';
  }else if(event.kind==='revoked'){
   requireHistory(event.revision===lastRevision&&decision==='accepted'&&
    Object.keys(proofs).join(',')==='representative','EVENT_ORDER');
   expected=historicalRevocation(scope,draft,proofs.representative,event.at);
   revoked++;decision='revoked';
  }else throw Error('INTAKE_HISTORY_EVENT_KIND');
  const {signedProofs,...recorded}=event;
  requireHistory(isDeepStrictEqual(recorded,expected),'EVENT_CHANGED');
  lastRevision=event.revision;lastAt=event.at;
 }
 const current=lastRevision===drafts.length?decision:'draft';
 requireHistory(state.state===current,'STATE_CHANGED');
 const latest=drafts.at(-1),lastEvent=(state.events??[]).at(-1);
 const effective=current==='accepted'&&lastEvent.expiresAt<=now?'expired':current;
 return {verified:true,scope:{...scope},revisions:drafts.length,accepted,revoked,
  latestRevision:latest.revision,latestDigest:latest.digest,historicalState:current,effectiveState:effective,
  executionAuthorized:false};
}
// Independently rebuild the scoped portal contract and verify both retained
// signatures at the recorded decision time. A historical result grants no access.
function verifyScopedOnboardingAcceptance(record,{now=Date.now()}={}){
 requireHistory(record&&record.version===1&&Number.isSafeInteger(record.at)&&record.at<=now&&
  record.scope&&record.data&&record.draft&&record.offer&&record.ruleProfile&&record.proofs,'PORTAL_RECORD');
 const {scope,data:d,owner,draft,offer,ruleProfile,proofs,at,digest}=record;
 requireHistory(typeof owner==='string'&&owner.length<=254&&
  Object.keys(scope).sort().join(',')==='orderId,runId,tenantId'&&Object.values(scope).every(id)&&
  scope.tenantId==='qa-onboarding'&&scope.runId==='r'+draft.revision&&
  /^[a-f0-9]{64}$/.test(digest),'PORTAL_SCOPE');
 let rebuilt,rebuiltOffer,rebuiltRules;
 try{
  const {firstClientOffer}=require('./first-client-commercial.cjs');
  const {buildRuleQuestionnaire,projectRuleProfile}=require('./product-business-rules.mjs');
  const details={domain:d.domain,urls:d.paths.map(p=>new URL(p,d.domain).href),skus:d.skus,
   journeys:d.journeys.map(j=>j.id),language:d.language,currency:'EUR',environment:'staging',retests:d.retests,
   ...(d.secretReference?{secretReference:d.secretReference}:{})};
  rebuilt=draftIntake(details,draft.revision);
  rebuiltOffer=firstClientOffer({requestId:scope.orderId,revision:draft.revision,details});
  const q=buildRuleQuestionnaire({tenantId:'qa-onboarding',orderId:scope.orderId},[],
   {currency:'EUR',precision:2,...d.rules});
  rebuiltRules=projectRuleProfile(q,draft.revision);
 }catch{throw Error('INTAKE_HISTORY_PORTAL_CONTRACT');}
 requireHistory(isDeepStrictEqual(rebuilt,draft)&&isDeepStrictEqual(rebuiltOffer,offer)&&
  isDeepStrictEqual(rebuiltRules,ruleProfile)&&offer.intakeDigest===draft.digest,'PORTAL_CONTRACT');
 const expected=sha(JSON.stringify({data:d,draftDigest:draft.digest,offerDigest:offer.digest,owner,
  ruleProfileDigest:ruleProfile.digest}));
 requireHistory(digest===expected,'PORTAL_DIGEST');
 const source=Buffer.from(record.domainSource||'','base64');
 const accepted=historicalAcceptance(scope,draft,proofs,source,at,digest);
 return {verified:true,scope:{...scope},revision:draft.revision,scopeDigest:digest,
  acceptedAt:at,expiresAt:accepted.expiresAt,effectiveState:accepted.expiresAt<=now?'expired':'accepted',
  executionAuthorized:false};
}
module.exports={verifyIntakeHistory,verifyScopedOnboardingAcceptance};
