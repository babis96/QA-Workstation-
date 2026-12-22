import {createRequire} from 'node:module';
import {generateShippingBoundaryCases} from './onboarding/pricing-rules.mjs';
const require=createRequire(import.meta.url);
const {planShardedRun}=require('./shard-budget.cjs');
const {summarizeBrowserMatrix}=require('./browser-matrix.cjs');
const {fixturePayment}=require('./qbe-order-fixture.cjs');
export function planFixtureExecution({orderId,timeBudgetMinutes=30}){
 if(!Number.isSafeInteger(timeBudgetMinutes)||timeBudgetMinutes<0||timeBudgetMinutes>120)throw Error('invalid_time_budget');
 const payment=fixturePayment(orderId);
 const shards=[
 {id:'smoke',required:true,estimatedMinutes:3},
 {id:'api',required:true,estimatedMinutes:3},
 {id:'financial',required:true,estimatedMinutes:5},
 {id:'payment-fixture',required:true,estimatedMinutes:2},
 {id:'firefox',required:true,estimatedMinutes:5},
 {id:'webkit',required:true,estimatedMinutes:5},
 {id:'a11y',required:false,estimatedMinutes:3},
 {id:'performance',required:false,estimatedMinutes:4}
 ].map(s=>({...s,costUsd:0}));
 return {mode:'fixture',liveAuthorized:false,plan:planShardedRun({clientId:orderId,shards,timeBudgetMinutes,costBudgetUsd:0,costPerMinuteUsd:0}),financialCases:generateShippingBoundaryCases(),payment};
}
export function summarizeFixtureExecution(entries){return summarizeBrowserMatrix(entries);}
