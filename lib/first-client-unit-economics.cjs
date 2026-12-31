'use strict';
// Scenario estimates from recorded local time. No payment or tax is verified here.
const {invoiceMetadataDraft}=require('./first-client-commercial.cjs');
const fail=()=>{throw Error('FIRST_CLIENT_ECONOMICS_INVALID');};
const amount=n=>Number.isSafeInteger(n)&&n>=0;
const safe=n=>{if(n>BigInt(Number.MAX_SAFE_INTEGER)||n<BigInt(Number.MIN_SAFE_INTEGER))fail();return Number(n);};
const ceil=(a,b)=>(a+b-1n)/b;
const floor=(a,b)=>a>=0n?a/b:-ceil(-a,b);

function estimateFirstClientEconomics({offer,workReport,assumptions}={}){
 const draft=invoiceMetadataDraft(offer);
 const keys=['currency','netRevenueMinor','operatorHourlyMinor','variableCostMinor','fixedCostMinor','plannedOrders'];
 if(!assumptions||Object.keys(assumptions).sort().join(',')!==keys.sort().join(',')||
  assumptions.currency!==draft.currency||!['netRevenueMinor','operatorHourlyMinor','variableCostMinor','fixedCostMinor']
   .every(k=>amount(assumptions[k]))||!Number.isSafeInteger(assumptions.plannedOrders)||assumptions.plannedOrders<1)
  fail();
 if(!workReport||workReport.schema!=='qbe-work-time-v1'||!Array.isArray(workReport.sessions)||
  !amount(workReport.operatorMs)||!amount(workReport.machineMs))fail();
 const seen=new Set(),totals={operator:0n,machine:0n};
 let finished=true;
 for(const session of workReport.sessions){
  if(!session||typeof session.sessionId!=='string'||seen.has(session.sessionId)||
   !Object.hasOwn(totals,session.kind)||!amount(session.elapsedMs)||
   !['active','paused','finished','incomplete'].includes(session.state))fail();
  seen.add(session.sessionId);totals[session.kind]+=BigInt(session.elapsedMs);
  if(session.state!=='finished'||session.outcome!=='completed')finished=false;
 }
 if(safe(totals.operator)!==workReport.operatorMs||safe(totals.machine)!==workReport.machineMs)fail();
 const kinds=new Set(workReport.sessions.map(s=>s.kind));
 if(!finished||!kinds.has('operator')||!kinds.has('machine')||workReport.eligibleForTargetComparison!==true)
  return {state:'BLOCKED',reason:'COMPLETE_TIME_RECORDS_REQUIRED',actualRevenueVerified:false};
 const revenue=BigInt(assumptions.netRevenueMinor),hourly=BigInt(assumptions.operatorHourlyMinor);
 const labor=ceil(totals.operator*hourly,3600000n),variable=BigInt(assumptions.variableCostMinor);
 const fixed=BigInt(assumptions.fixedCostMinor),orders=BigInt(assumptions.plannedOrders);
 const allocated=ceil(fixed,orders),contribution=revenue-labor-variable,profit=contribution-allocated;
 return {state:'SCENARIO_ESTIMATE',currency:draft.currency,offerDigest:draft.offerDigest,
  assumptions:{...assumptions},operatorMs:workReport.operatorMs,machineMs:workReport.machineMs,
  operatorCostMinor:safe(labor),allocatedFixedMinor:safe(allocated),
  contributionMinor:safe(contribution),estimatedProfitMinor:safe(profit),
  marginBps:revenue?safe(floor(profit*10000n,revenue)):null,
  breakEvenOrders:contribution>0n?safe(ceil(fixed,contribution)):null,
  withinThirtyMinutes:workReport.operatorMs<=1800000,actualRevenueVerified:false,
  independentCertification:false};
}
module.exports={estimateFirstClientEconomics};
