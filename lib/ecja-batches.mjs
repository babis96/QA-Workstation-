import {findEcjaRunner,runEcjaCase} from './ecja-runner-registry.mjs';
import {createFixtureBatchBudget,fixtureBatchBudgetSnapshot} from './fixture-batch-budget.mjs';
export function planEcjaBatches(ids,{size=10}={}){
 if(!Array.isArray(ids)||ids.length>121||new Set(ids).size!==ids.length||
  ids.some(id=>typeof id!=='string'||!/^ECJA-T\d{3}$/.test(id)||Number(id.slice(-3))<1||Number(id.slice(-3))>121)||
  !Number.isSafeInteger(size)||size<1||size>10)throw Error('ECJA_BATCH_PLAN_INVALID');
 const batches=[];
 for(let i=0;i<ids.length;i+=size)batches.push({index:batches.length,ids:ids.slice(i,i+size)});
 return {total:ids.length,batches};
}
// A work plan names the previously approved onboarding digest for every case.
// Dependencies must occur earlier in the plan and must pass on the selected project.
export function validateApprovedEcjaPlan(entries,project){
 if(!['chromium','firefox','webkit'].includes(project)||!Array.isArray(entries)||!entries.length||entries.length>121)
  throw Error('ECJA_APPROVED_PLAN_INVALID');
 const ids=entries.map(e=>e?.id);planEcjaBatches(ids);
 const seen=new Set();
 for(const entry of entries){
  if(!entry||Object.keys(entry).sort().join(',')!=='authorizationDigest,id,requires'||
   typeof entry.authorizationDigest!=='string'||!/^[a-f0-9]{64}$/.test(entry.authorizationDigest)||
   !Array.isArray(entry.requires)||new Set(entry.requires).size!==entry.requires.length||
   entry.requires.some(id=>!seen.has(id)))throw Error('ECJA_APPROVED_PLAN_INVALID');
  seen.add(entry.id);
 }
 return entries.map(e=>({...e,requires:[...e.requires]}));
}
// All batches share one guarded budget. Unavailable or denied cases remain visible.
export async function executeEcjaBatches({ids,scope,limits,resolveArgs,size=10,approvedPlan=null,project='chromium'}){
 const approved=approvedPlan===null?null:validateApprovedEcjaPlan(approvedPlan,project);
 if(approved&&JSON.stringify(approved.map(e=>e.id))!==JSON.stringify(ids))throw Error('ECJA_APPROVED_PLAN_INVALID');
 const bindings=new Map((approved||[]).map(e=>[e.id,e])),passed=new Set();
 const plan=planEcjaBatches(ids,{size});
 if(typeof resolveArgs!=='function')throw Error('ECJA_BATCH_RESOLVER_REQUIRED');
 const budget=createFixtureBatchBudget(scope,limits),results=[];
 for(const batch of plan.batches)for(const id of batch.ids){
  if(fixtureBatchBudgetSnapshot(budget).exhausted){results.push({id,status:'blocked',reason:'BUDGET_EXHAUSTED'});continue;}
  const binding=bindings.get(id);
  if(binding&&binding.requires.some(dep=>!passed.has(dep))){
   results.push({id,status:'blocked',reason:'PREREQUISITE_NOT_PASSED'});continue;
  }
  if(!findEcjaRunner(id)){results.push({id,status:'blocked',reason:'RUNNER_UNAVAILABLE'});continue;}
  try{
   const args=await resolveArgs(id);
   if(!args||!['tenantId','orderId','runId'].every(k=>args.scope?.[k]===scope[k]))throw Error('scope');
   if(binding){
    if(args.store?.getOnboardingResult(scope)?.authorizationDigest!==binding.authorizationDigest)throw Error('approval');
    args.store.requireFixtureExecution(scope,binding.authorizationDigest);
   }
   const result=await runEcjaCase(id,{...args,batchBudget:budget});
   const projectReceipts=result.executionReceipts.filter(r=>r.payload.project===project);
   if(binding&&result.audit.complete&&projectReceipts.length===result.audit.viewports.length&&
    projectReceipts.every(r=>r.payload.status==='expected'))passed.add(id);
   results.push({id,status:result.audit.complete?'executed':'blocked',reason:result.audit.complete?null:'EXECUTION_INCOMPLETE',
    executionReceipts:result.executionReceipts,audit:result.audit});
  }catch{results.push({id,status:'blocked',reason:'EXECUTION_OR_APPROVAL_BLOCKED'});}
 }
 return {...plan,results,budget:fixtureBatchBudgetSnapshot(budget)};
}
