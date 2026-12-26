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
// All batches share one guarded budget. Unavailable or denied cases remain visible.
export async function executeEcjaBatches({ids,scope,limits,resolveArgs,size=10}){
 const plan=planEcjaBatches(ids,{size});
 if(typeof resolveArgs!=='function')throw Error('ECJA_BATCH_RESOLVER_REQUIRED');
 const budget=createFixtureBatchBudget(scope,limits),results=[];
 for(const batch of plan.batches)for(const id of batch.ids){
  if(fixtureBatchBudgetSnapshot(budget).exhausted){results.push({id,status:'blocked',reason:'BUDGET_EXHAUSTED'});continue;}
  if(!findEcjaRunner(id)){results.push({id,status:'blocked',reason:'RUNNER_UNAVAILABLE'});continue;}
  try{
   const args=await resolveArgs(id);
   if(!args||!['tenantId','orderId','runId'].every(k=>args.scope?.[k]===scope[k]))throw Error('scope');
   const result=await runEcjaCase(id,{...args,batchBudget:budget});
   results.push({id,status:result.audit.complete?'executed':'blocked',reason:result.audit.complete?null:'EXECUTION_INCOMPLETE',
    executionReceipts:result.executionReceipts,audit:result.audit});
  }catch{results.push({id,status:'blocked',reason:'EXECUTION_OR_APPROVAL_BLOCKED'});}
 }
 return {...plan,results,budget:fixtureBatchBudgetSnapshot(budget)};
}
