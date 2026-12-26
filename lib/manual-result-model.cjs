'use strict';
const {hash}=require('./qa-result-model.cjs');
// Operator records remain explicitly unverified and are bound to their scope.
function manualResultParts(scopeDigest,plan=[],records=[]){
 if(!Array.isArray(plan)||!Array.isArray(records)||plan.length>100||records.length>1000)throw Error('INVALID_MANUAL_RESULTS');
 const charters=new Map(),ids=new Set(),outPlan=[],observations=[],findings=[];
 for(const c of plan){
  if(!c||typeof c.id!=='string'||!/^[a-z][a-z0-9_-]{0,63}$/.test(c.id)||charters.has(c.id)||
   c.status!=='untested'||c.executionAuthorized!==false)throw Error('INVALID_MANUAL_RESULTS');
  charters.set(c.id,[]);
 }
 for(const r of records){
  if(!r||typeof r.id!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(r.id)||
   ids.has(r.id)||!charters.has(r.charterId)||!['passed','failed','blocked'].includes(r.status)||
   r.source!=='operator-reported'||r.independentlyVerified!==false||r.executionAuthorized!==false||
   !Array.isArray(r.steps)||!r.steps.length||r.steps.length>30||r.steps.some(x=>typeof x!=='string'||!x.trim()||x.length>500)||
   typeof r.expected!=='string'||!r.expected.trim()||r.expected.length>2000||
   typeof r.actual!=='string'||!r.actual.trim()||r.actual.length>2000||
   (r.status==='failed'&&(typeof r.impact!=='string'||!r.impact.trim()||r.impact.length>2000))||
   (r.evidence!=null&&(!Array.isArray(r.evidence)||r.evidence.some(e=>!e||!/^[a-f0-9]{64}$/.test(e.sha256)||
    !Number.isSafeInteger(e.bytes)||e.bytes<1||e.source!=='operator-uploaded'))))throw Error('INVALID_MANUAL_RESULTS');
  ids.add(r.id);charters.get(r.charterId).push(r);
 }
 for(const [id,rows] of charters){
  rows.sort((a,b)=>a.id.localeCompare(b.id));
  for(let i=0;i<Math.max(1,rows.length);i++){
   const target={caseId:'charter-'+id,attempt:i+1,profile:'operator-reported',source:'manual'};
   outPlan.push(target);
   const r=rows[i];if(!r)continue;
   const evidenceDigest=hash(JSON.stringify([scopeDigest,r.id,r.charterId,r.status,r.steps,r.expected,r.actual,r.impact,r.evidence??[]]));
   observations.push({...target,status:r.status,reason:'OPERATOR_REPORTED_UNVERIFIED',evidenceDigest});
   if(r.status==='failed')findings.push({id:hash(JSON.stringify([scopeDigest,'manual-exploratory',r.id])),
    origin:'manual',decision:'needs-retest',target});
  }
 }
 return {plan:outPlan,observations,findings};
}
module.exports={manualResultParts};
