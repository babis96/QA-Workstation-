'use strict';
const {hash}=require('./qa-result-model.cjs');
// Planning decisions do not certify execution. Keep them visible as blocked.
function plannerResultParts(scopeDigest,cases=[]){
 if(!Array.isArray(cases)||cases.length>100)throw Error('INVALID_PLANNER_RESULTS');
 const plan=[],observations=[],seen=new Set();
 for(const c of cases){
  if(!c||typeof c.testId!=='string'||!/^QCA-[A-Z][A-Z0-9_-]{0,40}-\d{3}$/.test(c.testId)||seen.has(c.testId)||
   !['review-required','missing-oracle'].includes(c.status)||c.executionAuthorized!==false||
   !Array.isArray(c.missingPrerequisites)||c.missingPrerequisites.length>20||
   c.missingPrerequisites.some(x=>typeof x!=='string'||!/^[a-z][a-z0-9_-]{0,63}$/.test(x)))throw Error('INVALID_PLANNER_RESULTS');
  seen.add(c.testId);
  const target={caseId:c.testId,attempt:1,profile:'discovery',source:'planner'};
  plan.push(target);
  observations.push({...target,status:'blocked',reason:c.missingPrerequisites.length?'PLANNER_PREREQUISITE_REQUIRED':
   c.status==='missing-oracle'?'PLANNER_ORACLE_REQUIRED':'PLANNER_REVIEW_REQUIRED',
   evidenceDigest:hash(JSON.stringify([scopeDigest,c.testId,c.status,c.missingPrerequisites]))});
 }
 return {plan,observations};
}
module.exports={plannerResultParts};
