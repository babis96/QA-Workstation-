import {expectedCheckout} from './business-rules.mjs';
import {compareMoney} from './api-cases.mjs';
import {correlationReport} from './api-report.mjs';
export function generateFinancialCases(policy){
 const t=policy.freeShippingThresholdCents;
 expectedCheckout({...policy,subtotalCents:t,discountCents:0});
 if(t<1||t>Number.MAX_SAFE_INTEGER-2) throw new RangeError('unsupported threshold');
 return [[t-1,0],[t,0],[t+1,0],[t+1,2],[t, t]].map(([subtotalCents,discountCents],i)=>{
 const input={...policy,subtotalCents,discountCents};
 return {id:'FIN-'+(i+1),input,expected:expectedCheckout(input)};
 });
}
export async function runFinancialJourneys(policy,observe,site){
 if(typeof observe!=='function'||! /^[A-Z]{3}$/.test(policy.currency)) throw new Error('explicit observation and currency required');
 const cases=generateFinancialCases(policy),rows=[];
 for(const c of cases){
 const evidence=await observe(c.input,c.id);
 const expected=Object.entries(c.expected).map(([field,cents])=>({id:field,cents,currency:policy.currency}));
 for(const [label,a,b] of [['UI-API',evidence.ui,evidence.api],['RULE-UI',expected,evidence.ui],['RULE-API',expected,evidence.api]]){
 rows.push(...compareMoney(a,b).map(r=>({...r,id:c.id+'/'+label+'/'+r.id})));
 }
 }
 return {cases,rows,report:correlationReport(rows,site)};
}
