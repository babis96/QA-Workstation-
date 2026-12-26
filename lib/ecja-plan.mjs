import fs from 'node:fs';
import {bindAdapterCases} from './competitive-adapters.mjs';
import {coverageLedger} from './competitive-coverage.mjs';
import {mergeEcjaSpecifications} from './ecja-specifications.mjs';
import {findEcjaRunner,runEcjaCase,verifyEcjaExecutionReceipt} from './ecja-runner-registry.mjs';
import {reviewEcjaExecution} from './ecja-execution-plan.mjs';
const catalogDocument=JSON.parse(fs.readFileSync(new URL('./ecja-catalog.json',import.meta.url),'utf8'));
const specificationDocument=JSON.parse(fs.readFileSync(new URL('./ecja-specifications.json',import.meta.url),'utf8'));
export const catalog=mergeEcjaSpecifications(catalogDocument,specificationDocument);
export function planEcja(observation,project,{scope,scopeRevision,receipts=[]}={}){
 if(!Array.isArray(receipts))throw Error('ECJA_RECEIPTS_INVALID');
 const requirements=catalog.map(c=>({id:c.id,project}));
 const reviews=new Map(reviewEcjaExecution(catalog).map(r=>[r.id,r]));
 const mapped=[...reviews.values()].filter(r=>r.mapping?.candidateCapability)
  .map(r=>({id:r.id,capability:r.mapping.candidateCapability}));
 const bindings=new Map(bindAdapterCases(mapped,observation).map(x=>[x.id,x]));
 const observed=new Map();
 for(const receipt of receipts){
  const r=verifyEcjaExecutionReceipt(receipt,{scope,scopeRevision,project});
  if(observed.has(r.caseId))throw Error('ECJA_DUPLICATE_RECEIPT');
  observed.set(r.caseId,r);
 }
 const cases=catalog.map(c=>{
  const r=observed.get(c.id),runner=findEcjaRunner(c.id);
  const status=r?(r.status==='expected'?'passed':r.status==='unexpected'?'failed':'blocked'):'blocked';
  return {...c,executionPlan:reviews.get(c.id),binding:bindings.get(c.id)??null,runner,
   executionAuthorized:false,status,reason:r?(status==='blocked'?'EXECUTION_SKIPPED':null):
    runner?'FIXTURE_APPROVAL_REQUIRED':'CASE_RUNNER_CERTIFICATION_REQUIRED'};
 });
 return {cases,coverage:coverageLedger(requirements,cases.map(({id,status})=>({id,project,status})))};
}
// The registered runner still enforces the stored, scoped execution grant.
export async function executePlannedEcjaCase(caseId,args,observation,project){
 if(!catalog.some(c=>c.id===caseId)||!findEcjaRunner(caseId))throw Error('ECJA_RUNNER_UNAVAILABLE');
 if(!['chromium','firefox','webkit'].includes(project))throw Error('ECJA_PROJECT_INVALID');
 const result=await runEcjaCase(caseId,args);
 const receipts=result.executionReceipts.filter(r=>r.payload.project===project);
 return {...result,plan:planEcja(observation,project,{scope:result.audit.scope,
  scopeRevision:result.audit.scopeRevision,receipts})};
}
