import {createHash} from 'node:crypto';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import scheduler from './client-scheduler.cjs';
const id=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(x);
export function monitoringPlan(approval,schedule,now){
 if(!approval||!schedule||!Number.isSafeInteger(now)||now<0||!id(approval.tenantId)||!id(approval.orderId)||!Array.isArray(approval.tests)||!approval.tests.length||approval.tests.some(x=>!id(x))||new Set(approval.tests).size!==approval.tests.length)throw Error('INVALID_MONITORING_APPROVAL');
 const target=assertFixtureTarget(approval.target).href;
 if(schedule.optIn!==true||approval.approved!==true)return {status:'BLOCKED',reason:'opt-in-required'};
 if(!Number.isSafeInteger(schedule.due)||schedule.due<0||!Number.isSafeInteger(schedule.intervalMinutes)||schedule.intervalMinutes<60)throw Error('INVALID_MONITORING_SCHEDULE');
 if(now<schedule.due)return {status:'BLOCKED',reason:'not-due'};
 const tests=[...approval.tests].sort();
 const digest=createHash('sha256').update(JSON.stringify([approval.tenantId,approval.orderId,target,tests,schedule.due])).digest('hex');
 return {status:'READY',simulationOnly:true,target,tests,scope:{tenantId:approval.tenantId,orderId:approval.orderId,runId:digest},token:digest};
}
export async function simulateMonitoring({store,approval,schedule,now,request,limits}){
 const plan=monitoringPlan(approval,schedule,now);
 if(plan.status!=='READY')return plan;
 if(!Number.isSafeInteger(request?.requests)||request.requests<plan.tests.length||!Number.isSafeInteger(request.bytes)||request.bytes<1||request.costCents!==0||request.freeVerified!==true)return {status:'BLOCKED',reason:'invalid-budget'};
 return scheduler.runReservedClient({store,scope:plan.scope,token:plan.token,request,limits,execute:async()=>({simulationOnly:true,executedTests:0,plannedTests:plan.tests,target:plan.target})});
}
