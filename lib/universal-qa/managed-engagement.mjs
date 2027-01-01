import { isIP } from 'node:net';
import { digest,freeze,identifier } from './contracts.mjs';
import { capabilities } from './market.mjs';

const day=86400000;
const keys=(x,expected)=>x&&typeof x==='object'&&!Array.isArray(x)&&
  Object.keys(x).sort().join(',')===expected;
function fail(code){throw Error('UQA_ENGAGEMENT_'+code);}
function currentProof(prospect,scope,now){
  const a=prospect?.assessment;
  if(!a||!Array.isArray(a.matched)||!Array.isArray(a.unresearched)||
    !Array.isArray(a.proofRuns)||scope.some(k=>!a.matched.includes(k)||a.unresearched.includes(k)))
    fail('PROOF');
  const proofs=a.proofRuns.filter(p=>p.expiresAt>now);
  if(!proofs.length)fail('PROOF');
  return proofs.map(({id,reportDigest,expiresAt})=>({id,reportDigest,expiresAt}))
    .sort((a,b)=>a.id.localeCompare(b.id,'en'));
}
function binding(r){
  return digest({id:r.id,prospectId:r.prospectId,prospectRevision:r.prospectRevision,scope:r.scope,
    priceCents:r.priceCents,currency:r.currency,quoteExpiresAt:r.quoteExpiresAt,dueAt:r.dueAt,proofRuns:r.proofRuns});
}
export function createEngagement(input,prospect,now=Date.now()){
  if(!keys(input,'currency,dueAt,id,priceCents,prospectId,quoteExpiresAt,scope')||
    !Number.isSafeInteger(now))fail('INPUT');
  identifier(input.id);identifier(input.prospectId);
  if(!prospect||prospect.id!==input.prospectId||!Number.isSafeInteger(prospect.revision))fail('PROSPECT');
  const scope=input.scope;
  if(!Array.isArray(scope)||!scope.length||scope.length>20||
    scope.some(k=>typeof k!=='string'||!Object.hasOwn(capabilities,k))||new Set(scope).size!==scope.length||
    input.currency!=='EUR'||!Number.isSafeInteger(input.priceCents)||input.priceCents<1||input.priceCents>100000000||
    !Number.isSafeInteger(input.quoteExpiresAt)||!Number.isSafeInteger(input.dueAt)||
    input.quoteExpiresAt<=now||input.quoteExpiresAt>now+30*day||
    input.dueAt<input.quoteExpiresAt||input.dueAt>now+90*day)fail('INPUT');
  const sorted=[...scope].sort(),proofRuns=currentProof(prospect,sorted,now);
  const r={schema:'uqa-managed-engagement/1',id:input.id,prospectId:prospect.id,
    prospectRevision:prospect.revision,scope:sorted,priceCents:input.priceCents,currency:input.currency,
    quoteExpiresAt:input.quoteExpiresAt,dueAt:input.dueAt,proofRuns,
    state:'draft',revision:1,createdAt:now,issuedAt:null,authorization:null};
  return freeze({...r,quoteDigest:binding(r)});
}
export function assertEngagementCurrent(record,prospect,now=Date.now()){
  if(!record||record.schema!=='uqa-managed-engagement/1'||record.quoteDigest!==binding(record)||
    !prospect||prospect.id!==record.prospectId||prospect.revision!==record.prospectRevision)
    fail('STALE');
  const proofs=currentProof(prospect,record.scope,now);
  if(digest(proofs)!==digest(record.proofRuns))fail('STALE');
  return true;
}
function targetOrigin(value){
  let u;try{u=new URL(value);}catch{fail('TARGET');}
  const h=u.hostname.toLowerCase();
  if(u.protocol!=='https:'||u.origin!==value||u.username||u.password||u.port||
    !h.includes('.')||isIP(h.replace(/^\[|\]$/g,''))||/(?:^|\.)(?:localhost|local|internal|test|invalid)$/.test(h))
    fail('TARGET');
  return u.origin;
}
// The caller must enforce the owner role. Recording a reference never creates an execution grant.
export function transitionEngagement(record,action,input,{prospect,now=Date.now()}={}){
  if(!record||record.quoteDigest!==binding(record)||!Number.isSafeInteger(now))fail('STALE');
  let next={...record,revision:record.revision+1};
  if(action==='issue'){
    if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).length)fail('INPUT');
    if(record.state!=='draft'||now>=record.quoteExpiresAt)fail('STATE');
    assertEngagementCurrent(record,prospect,now);
    next={...next,state:'issued',issuedAt:now};
  }else if(action==='authorize'){
    if(!keys(input,'approvedAt,expiresAt,quoteDigest,reference,targetOrigin')||
      record.state!=='issued'||now>=record.quoteExpiresAt||input.quoteDigest!==record.quoteDigest)
      fail('AUTHORIZATION');
    assertEngagementCurrent(record,prospect,now);identifier(input.reference);
    if(!Number.isSafeInteger(input.approvedAt)||!Number.isSafeInteger(input.expiresAt)||
      input.approvedAt<record.issuedAt||input.approvedAt>now||input.expiresAt<=now||
      input.expiresAt>record.dueAt)fail('AUTHORIZATION');
    next={...next,state:'authorized',authorization:{reference:input.reference,
      approvedAt:input.approvedAt,expiresAt:input.expiresAt,targetOrigin:targetOrigin(input.targetOrigin),
      quoteDigest:input.quoteDigest}};
  }else if(action==='close'||action==='cancel'){
    if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).length)fail('INPUT');
    if(action==='close'?record.state!=='authorized':!['draft','issued','authorized'].includes(record.state))
      fail('STATE');
    next={...next,state:action==='close'?'closed':'cancelled'};
  }else fail('ACTION');
  return freeze(next);
}
