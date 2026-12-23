import {runFinancialJourneys,generateFinancialCases} from './financial-journey.mjs';
export function financialPlan(profile){
 if(!profile||typeof profile.clientId!=='string'||! /^[a-z0-9-]{1,64}$/.test(profile.clientId)) throw new Error('invalid client scope');
 if(profile.financial?.approved!==true||profile.financial?.mode!=='synthetic') return {ready:false,reason:'explicit synthetic policy approval required'};
 const {currency,vatBps,shippingCents,freeShippingThresholdCents}=profile.financial;
 if(typeof currency!=='string'||! /^[A-Z]{3}$/.test(currency)) throw new Error('invalid currency');
 const policy={currency,vatBps,shippingCents,freeShippingThresholdCents};
 return {ready:true,clientId:profile.clientId,policy,cases:generateFinancialCases(policy)};
}
export async function executeFinancialOnboarding(profile,observe){
 const plan=financialPlan(profile);
 if(!plan.ready) return plan;
 const result=await runFinancialJourneys(plan.policy,observe,plan.clientId);
 return {...plan,...result};
}
export function mergeFinancialReport(base,financial){
 if(!financial.ready||!financial.report) throw new Error('financial evidence unavailable');
 if(!Array.isArray(base.suites)||!base.stats) throw new Error('invalid base report');
 const stats={...base.stats};
 if(!Number.isFinite(Date.parse(stats.startTime))) stats.startTime=financial.report.stats.startTime;
 if(!Number.isFinite(Date.parse(stats.startTime))) throw new Error('missing execution timestamp');
 for(const k of ['expected','unexpected']) {
 if(!Number.isSafeInteger(stats[k])||stats[k]<0) throw new Error('invalid report counts');
 stats[k]+=financial.report.stats[k];
 }
 return {...base,stats,suites:[...base.suites,...financial.report.suites]};
}
