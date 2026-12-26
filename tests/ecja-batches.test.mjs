import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../lib/ecja-plan.mjs';
import {planEcjaBatches,executeEcjaBatches,validateApprovedEcjaPlan} from '../lib/ecja-batches.mjs';
import {createFixtureBatchBudget,fixtureBatchBudgetSnapshot,withFixtureBatchBudget} from '../lib/fixture-batch-budget.mjs';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const limits={requests:2,bytes:5,durationMs:60000};
test('batches preserve all IDs at 10, 11 and 121 and reject duplicates',()=>{
 const ids=catalog.map(c=>c.id);
 for(const n of [10,11,121]){
  const p=planEcjaBatches(ids.slice(0,n));
  assert.equal(p.total,n);
  assert.deepEqual(p.batches.flatMap(b=>b.ids),ids.slice(0,n));
  assert.equal(p.batches.length,Math.ceil(n/10));
 }
 assert.throws(()=>planEcjaBatches([ids[0],ids[0]]),/PLAN_INVALID/);
 assert.throws(()=>planEcjaBatches(ids,{size:11}),/PLAN_INVALID/);
});
test('batch budget is scoped and shared by guarded browser contexts',async()=>{
 const token=createFixtureBatchBudget(scope,limits);
 const policy={requests:100,bytes:100};
 assert.throws(()=>withFixtureBatchBudget(token,{...scope,tenantId:'tenant_b'},policy,()=>{}),/SCOPE_MISMATCH/);
 assert.throws(()=>fixtureBatchBudgetSnapshot({}),/BUDGET_INVALID/);
 function context(){const c={async routeWebSocket(){},async route(_,h){c.handler=h;}};return c;}
 async function request(c){
  let fetched=false,fulfilled=false;
  await c.handler({request:()=>({url:()=> 'http://127.0.0.1:1234/x',method:()=> 'GET',isNavigationRequest:()=>false}),
   async fetch(){fetched=true;return {status:()=>200,body:async()=>Buffer.from('abc'),dispose:async()=>{}};},
   async abort(){},async fulfill(){fulfilled=true;}});
  return {fetched,fulfilled};
 }
 const a=context(),b=context();
 const install=c=>withFixtureBatchBudget(token,scope,policy,(effective,usage)=>
  installFixtureBrowserGuard(c,'http://127.0.0.1:1234',effective,()=>false,usage));
 await install(a);await install(b);
 assert.deepEqual(await request(a),{fetched:true,fulfilled:true});
 assert.deepEqual(await request(b),{fetched:true,fulfilled:false});
 assert.deepEqual(await request(a),{fetched:false,fulfilled:false});
 assert.equal(fixtureBatchBudgetSnapshot(token).exhausted,true);
 assert.throws(()=>install(context()),/BUDGET_EXHAUSTED/);
});
test('unregistered cases remain blocked without invoking an execution resolver',async()=>{
 const ids=['ECJA-T001','ECJA-T002'];
 const result=await executeEcjaBatches({ids,scope,limits,resolveArgs(){throw Error('must not run');}});
 assert.deepEqual(result.results.map(r=>r.reason),['RUNNER_UNAVAILABLE','RUNNER_UNAVAILABLE']);
 const digest='a'.repeat(64),entries=[{id:ids[0],authorizationDigest:digest,requires:[]},
  {id:ids[1],authorizationDigest:digest,requires:[ids[0]]}];
 assert.equal(validateApprovedEcjaPlan(entries,'chromium').length,2);
 assert.throws(()=>validateApprovedEcjaPlan([...entries].reverse(),'chromium'),/APPROVED_PLAN_INVALID/);
 assert.throws(()=>validateApprovedEcjaPlan([{...entries[0],authorizationDigest:'bad'}],'chromium'),/APPROVED_PLAN_INVALID/);
 const gated=await executeEcjaBatches({ids,scope,limits,approvedPlan:entries,project:'chromium',
  resolveArgs(){throw Error('must not run');}});
 assert.deepEqual(gated.results.map(r=>r.reason),['RUNNER_UNAVAILABLE','PREREQUISITE_NOT_PASSED']);
 const denied=await executeEcjaBatches({ids:['ECJA-T013'],scope,limits,
  approvedPlan:[{id:'ECJA-T013',authorizationDigest:digest,requires:[]}],
  resolveArgs:()=>({scope,store:{getOnboardingResult:()=>({authorizationDigest:'b'.repeat(64)})}})});
 assert.equal(denied.results[0].reason,'EXECUTION_OR_APPROVAL_BLOCKED');
});
