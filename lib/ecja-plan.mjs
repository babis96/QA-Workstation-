import {executeEcjaBatches,validateApprovedEcjaPlan} from './ecja-batches.mjs';
import fs from 'node:fs';
import {bindAdapterCases} from './competitive-adapters.mjs';
import {coverageLedger} from './competitive-coverage.mjs';
import {mergeEcjaSpecifications} from './ecja-specifications.mjs';
import {findEcjaRunner,runEcjaCase,verifyEcjaExecutionReceipt} from './ecja-runner-registry.mjs';
import {DEFAULT_VIEWPORT,viewportKey} from './fixture-viewports.mjs';
import {verifyEcjaApplicability} from './ecja-applicability.mjs';
import {verifyEcjaReview} from './ecja-review-evidence.mjs';
import {reviewEcjaExecution} from './ecja-execution-plan.mjs';
const catalogDocument=JSON.parse(fs.readFileSync(new URL('./ecja-catalog.json',import.meta.url),'utf8'));
const specificationDocument=JSON.parse(fs.readFileSync(new URL('./ecja-specifications.json',import.meta.url),'utf8'));
export const catalog=mergeEcjaSpecifications(catalogDocument,specificationDocument);
export function planEcja(observation,project,{scope,scopeRevision,viewport=DEFAULT_VIEWPORT,receipts=[],reviews:humanReviews=[],applicability=[]}={}){
 if(!Array.isArray(receipts)||!Array.isArray(humanReviews)||!Array.isArray(applicability))throw Error('ECJA_RECEIPTS_INVALID');
 const requirements=catalog.map(c=>({id:c.id,project}));
 const reviews=new Map(reviewEcjaExecution(catalog).map(r=>[r.id,r]));
 const mapped=[...reviews.values()].filter(r=>r.mapping?.candidateCapability)
  .map(r=>({id:r.id,capability:r.mapping.candidateCapability}));
 const bindings=new Map(bindAdapterCases(mapped,observation).map(x=>[x.id,x]));
 const observed=new Map();
 for(const receipt of receipts){
  const r=verifyEcjaExecutionReceipt(receipt,{scope,scopeRevision,project,viewport});
  if(observed.has(r.caseId))throw Error('ECJA_DUPLICATE_RECEIPT');
  observed.set(r.caseId,r);
 }
 const decisions=new Map();
 for(const evidence of humanReviews){
  const id=evidence?.payload?.caseId,r=observed.get(id);
  if(!r||!reviews.get(id)?.manualReviewRequired||decisions.has(id))throw Error('ECJA_REVIEW_UNEXPECTED');
  decisions.set(id,verifyEcjaReview(evidence,{caseId:id,project,scope,scopeRevision,evidenceSha256:r.evidenceSha256}));
 }
 const exclusions=new Map();
 for(const evidence of applicability){
  const id=evidence?.record?.caseId;
  if(!catalog.some(c=>c.id===id)||observed.has(id)||exclusions.has(id))throw Error('ECJA_APPLICABILITY_UNEXPECTED');
  exclusions.set(id,verifyEcjaApplicability(evidence,{caseId:id,project,scope,scopeRevision,viewport}));
 }
 const cases=catalog.map(c=>{
  const r=observed.get(c.id),runner=findEcjaRunner(c.id);
  const reviewRequired=reviews.get(c.id).manualReviewRequired;
  const needsReview=!!r&&r.status==='expected'&&reviewRequired&&!decisions.has(c.id);
  const status=exclusions.has(c.id)?'not-applicable':needsReview?'blocked':r?(r.status==='unexpected'||decisions.get(c.id)==='rejected'?'failed':
   r.status==='expected'?'passed':'blocked'):'blocked';
  return {...c,executionPlan:reviews.get(c.id),binding:bindings.get(c.id)??null,runner,
   executionAuthorized:false,status,reason:exclusions.has(c.id)?exclusions.get(c.id):needsReview?'HUMAN_REVIEW_REQUIRED':r?(decisions.get(c.id)==='rejected'?'HUMAN_REVIEW_REJECTED':status==='blocked'?'EXECUTION_SKIPPED':status==='failed'?'OBSERVATION_FAILED':null):
    runner?'FIXTURE_APPROVAL_REQUIRED':'CASE_RUNNER_CERTIFICATION_REQUIRED'};
 });
 return {cases,coverage:coverageLedger(requirements,cases.map(({id,status})=>({id,project,status})))};
}
// The registered runner still enforces the stored, scoped execution grant.
export async function executePlannedEcjaCase(caseId,args,observation,project){
 if(!catalog.some(c=>c.id===caseId)||!findEcjaRunner(caseId))throw Error('ECJA_RUNNER_UNAVAILABLE');
 if(!['chromium','firefox','webkit'].includes(project))throw Error('ECJA_PROJECT_INVALID');
 const result=await runEcjaCase(caseId,args);
 const viewport=args.viewports?.[0]??DEFAULT_VIEWPORT;
 const receipts=result.executionReceipts.filter(r=>r.payload.project===project&&viewportKey(r.payload.viewport)===viewportKey(viewport));
 return {...result,plan:planEcja(observation,project,{scope:result.audit.scope,
  scopeRevision:result.audit.scopeRevision,viewport,receipts})};
}

// Execute only the reviewed, digest-bound plan and rebuild the full 121-case ledger
// from signed runtime receipts. A missing runner or unmet dependency stays blocked.
export async function executeApprovedEcjaPlan({entries,scope,project,observation,limits,resolveArgs,viewport=DEFAULT_VIEWPORT}){
 const approvedPlan=validateApprovedEcjaPlan(entries,project);
 const execution=await executeEcjaBatches({ids:approvedPlan.map(e=>e.id),scope,limits,resolveArgs,approvedPlan,project});
 const revisions=new Set(execution.results.filter(r=>r.audit).map(r=>r.audit.scopeRevision));
 if(revisions.size>1)throw Error('ECJA_PLAN_SCOPE_MISMATCH');
 const scopeRevision=[...revisions][0];
 const receipts=execution.results.flatMap(r=>r.executionReceipts||[]).filter(r=>r.payload.project===project&&viewportKey(r.payload.viewport)===viewportKey(viewport));
 const plan=planEcja(observation,project,{scope,scopeRevision,viewport,receipts});
 return {execution,plan};
}
