'use strict';
function evaluateImprovement(baseline,candidate){
 if(!Array.isArray(baseline)||!Array.isArray(candidate)||!baseline.length||baseline.length!==candidate.length)throw Error('invalid_benchmark');
 const index=rows=>{const m=new Map();for(const r of rows){if(typeof r.id!=='string'||!r.id||m.has(r.id)||typeof r.passed!=='boolean'||!Number.isSafeInteger(r.durationMs)||r.durationMs<0)throw Error('invalid_sample');m.set(r.id,r);}return m;};
 const a=index(baseline),b=index(candidate);
 let regressions=0,improvements=0,beforeMs=0,afterMs=0;
 for(const [id,x] of a){const y=b.get(id);if(!y)throw Error('benchmark_mismatch');regressions+=Number(x.passed&&!y.passed);improvements+=Number(!x.passed&&y.passed);beforeMs+=x.durationMs;afterMs+=y.durationMs;}
 return {regressions,improvements,beforeMs,afterMs,recommendReview:regressions===0&&improvements>0,autoDeploy:false};
}

// Generate review proposals from repeated, recorded manual exceptions. Notes,
// operator labels and target URLs never enter the proposal.
const {createHash}=require('node:crypto');
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const digest=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
const uuid=value=>typeof value==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
const id=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(value);
const suggestions=Object.freeze({
 authorization:'Review collection of authorization evidence',
 'business-oracles':'Review collection of business rules',
 'permission-expiry-missing':'Review permission expiry collection',
 'permission-expired':'Review permission renewal handling',
 locale:'Review locale collection',
 currency:'Review currency collection',
 checkoutStop:'Review checkout stop collection',
 'external-execution-blocked':'Review external execution requirements',
 'missing-oracle':'Review missing test expectations',
 'ambiguous-selector':'Review selector discovery and confirmation'
});
function proposeRecurringImprovements(desks,scope){
 if(!scope||Object.keys(scope).sort().join(',')!=='orderId,tenantId'||
  !id(scope.tenantId)||!id(scope.orderId)||!Array.isArray(desks)||desks.length>100)
  throw Error('IMPROVEMENT_SCOPE_INVALID');
 const seen=new Set(),groups=new Map();
 let count=0;
 for(const desk of desks){
  if(!desk||desk.scope?.tenantId!==scope.tenantId||desk.scope?.orderId!==scope.orderId||
   !uuid(desk.draftId)||seen.has(desk.draftId)||!digest(desk.revision)||
   desk.executionAuthorized!==false||!Array.isArray(desk.items)||!Array.isArray(desk.decisions))
   throw Error('IMPROVEMENT_DESK_INVALID');
  seen.add(desk.draftId);
  count+=desk.items.length+desk.decisions.length;
  if(count>10000)throw Error('IMPROVEMENT_LIMIT');
  const items=new Map();
  for(const item of desk.items){
   if(!item||!digest(item.id)||items.has(item.id)||!Object.hasOwn(suggestions,item.kind)||
    item.blocking!==true||item.requiresHuman!==true)throw Error('IMPROVEMENT_ITEM_INVALID');
   items.set(item.id,item.kind);
  }
  const decisions=new Set();
  for(const decision of desk.decisions){
   if(!decision||!uuid(decision.id)||decisions.has(decision.id)||
    decision.scope?.tenantId!==scope.tenantId||decision.scope?.orderId!==scope.orderId||
    decision.draftId!==desk.draftId||decision.revision!==desk.revision||
    !items.has(decision.exceptionId)||!['needs-information','reviewed'].includes(decision.decision)||
    decision.blocking!==true||decision.executionAuthorized!==false||decision.operatorIdentityVerified!==false)
    throw Error('IMPROVEMENT_DECISION_INVALID');
   decisions.add(decision.id);
   const kind=items.get(decision.exceptionId);
   if(!groups.has(kind))groups.set(kind,new Map());
   const drafts=groups.get(kind),ref=hash([scope.tenantId,scope.orderId,desk.draftId,desk.revision,decision.exceptionId,decision.id]);
   if(!drafts.has(desk.draftId))drafts.set(desk.draftId,new Set());
   drafts.get(desk.draftId).add(ref);
  }
 }
 const items=[...groups].filter(([,drafts])=>drafts.size>=2).map(([kind,drafts])=>({
  id:hash([scope.tenantId,scope.orderId,kind]),kind,title:suggestions[kind],
  distinctDrafts:drafts.size,evidenceDigests:[...drafts.values()].flatMap(refs=>[...refs]).sort(),
  status:'proposed',reviewRequired:true,executionAuthorized:false
 })).sort((a,b)=>b.distinctDrafts-a.distinctDrafts||a.kind.localeCompare(b.kind));
 return {version:1,scope:{...scope},items,automaticDeployment:false};
}
module.exports={evaluateImprovement,proposeRecurringImprovements};
