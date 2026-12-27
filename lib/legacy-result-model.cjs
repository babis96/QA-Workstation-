'use strict';
const {buildResultModel,hash}=require('./qa-result-model.cjs');
const {manualResultParts}=require('./manual-result-model.cjs');
const {classifyLegacyFailure}=require('./legacy-failure-cause.cjs');
const safeProfile=value=>typeof value==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_.@:-]{0,127}$/.test(value)?
 value:'profile-'+hash(JSON.stringify(value??null)).slice(0,24);
function legacyCase({identity,name,specId,project}){
 return {caseId:'case-'+hash(JSON.stringify([identity??null,name??null,specId??null,project??null])),
  profile:safeProfile(project),source:'legacy'};
}
function legacyResultModel(scopeDigest,rows,manual=[],{plan:manualPlan=[],records:manualRecords=[]}={}){
 const plan=[],observations=[],findings=[],references=new Map();
 for(const row of rows){
  const base=legacyCase(row),attempts=Array.isArray(row.attempts)?row.attempts:[];
  if(attempts.length>1000)throw Error('INVALID_LEGACY_ATTEMPTS');
  const expected=row.expectedStatus??'passed';
  if(!['passed','failed','skipped'].includes(expected))throw Error('INVALID_LEGACY_EXPECTATION');
  for(let i=0;i<Math.max(1,attempts.length);i++){
   const target={...base,attempt:i+1};plan.push(target);
   if(i>=attempts.length)continue;
   const actual=attempts[i]?.status;
   const mapped={passed:['passed',null],failed:['failed',null],timedOut:['failed','TEST_TIMEOUT'],
    interrupted:['blocked','RUN_INTERRUPTED'],skipped:['skipped','TEST_SKIPPED']}[actual]??['blocked','UNKNOWN_LEGACY_STATUS'];
   const reason=actual==='failed'&&expected==='failed'?'EXPECTED_FAILURE':
    actual==='passed'&&expected==='failed'?'UNEXPECTED_PASS':
    actual==='failed'?classifyLegacyFailure(attempts[i]?.error).reason:mapped[1];
   observations.push({...target,status:mapped[0],reason});
  }
  for(const reference of row.references??[]){
   if(typeof reference!=='string')continue;
   // A run-level reference cannot identify one of several attempts.
   const target=attempts.length===1?{...base,attempt:1}:null;
   references.set(reference,references.has(reference)?null:target);
  }
 }
 for(const [index,bug] of manual.entries()){
  const decision=['confirmed','needs-retest','not-a-bug'].includes(bug?.decision)?bug.decision:'needs-retest';
  findings.push({id:hash(JSON.stringify([scopeDigest,'manual',index,bug])),origin:'manual',decision,
   target:typeof bug?.source==='string'?references.get(bug.source)??null:null});
 }
 const extra=manualResultParts(scopeDigest,manualPlan,manualRecords);
 return buildResultModel({scopeDigest,plan:[...plan,...extra.plan],observations:[...observations,...extra.observations],findings:[...findings,...extra.findings]});
}
module.exports={legacyCase,legacyResultModel};
