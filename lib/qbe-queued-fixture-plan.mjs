import {createHash} from 'node:crypto';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import {planFixtureExecution} from './qbe-execution-plan.mjs';
function prepare(scope,target,timeBudgetMinutes){
 const url=assertFixtureTarget(target);
 if(url.search||url.hash||!scope?.jobId)throw Error('QBE_PLAN_INPUT_INVALID');
 const plan=planFixtureExecution({orderId:scope.orderId,timeBudgetMinutes});
 const digest=createHash('sha256').update(JSON.stringify([scope.tenantId,scope.orderId,scope.jobId,url.href,timeBudgetMinutes,plan])).digest('hex');
 return {digest,plan,target:url.href,timeBudgetMinutes};
}
// Queue an offline plan, never a browser run. The digest binds scope and inputs.
export function enqueueFixturePlan(queue,scope,{target,timeBudgetMinutes=30,requests=0,bytes=0,due=Date.now()}){
 const prepared=prepare(scope,target,timeBudgetMinutes),{digest}=prepared;
 const inserted=queue.enqueue(scope,{digest,requests,bytes,costCents:0,freeVerified:true,maxAttempts:1,due});
 return {...prepared,inserted,executionAuthorized:false};
}
export async function collectQueuedFixturePlan(queue,scope,prepared){
 if(!prepared||prepared.executionAuthorized!==false)throw Error('QBE_PLAN_INPUT_INVALID');
 let plan=null;
 const state=await queue.run(scope,async({digest,signal})=>{
  const expected=prepare(scope,prepared.target,prepared.timeBudgetMinutes);
  if(signal.aborted||digest!==prepared.digest||digest!==expected.digest||
   JSON.stringify(prepared.plan)!==JSON.stringify(expected.plan))throw Error('QBE_PLAN_BINDING_CHANGED');
  plan=expected.plan;return {outcome:'success'};
 });
 return {state,plan,executionAuthorized:false};
}
