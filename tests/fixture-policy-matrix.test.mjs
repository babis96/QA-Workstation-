import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateAction} from '../lib/onboarding/permission-guard.mjs';
import {orderScenarios} from '../fixtures/product-order-scenarios.mjs';

test('each synthetic order admits reads and denies forbidden effects',()=>{
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},origin='http://127.0.0.1:12345';
 const permission={status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[origin],
  scope,maxPages:20,minNavIntervalMs:0};
 assert.equal(orderScenarios.length,20);
 let denied=0;
 for(const scenario of orderScenarios){
  const action={url:origin+scenario.path,method:'GET',scope};
  assert.deepEqual(evaluateAction(permission,action),{allowed:true,reason:'OK'},scenario.id);
  const checks=[
   [permission,{...action,method:'POST'},{},'WRITE_METHOD_BLOCKED'],
   [permission,{...action,method:'DELETE'},{},'WRITE_METHOD_BLOCKED'],
   [permission,{...action,kind:'cart-mutation'},{},'CART_MUTATION_BLOCKED'],
   [permission,{...action,kind:'checkout-submit'},{},'CHECKOUT_SUBMIT_BLOCKED'],
   [permission,{...action,url:'http://127.0.0.1:54321'+scenario.path},{},'ORIGIN_NOT_ALLOWED'],
   [permission,{...action,scope:{...scope,tenantId:'tenant_b'}},{},'SCOPE_MISMATCH'],
   [{...permission,revokedAt:new Date().toISOString()},action,{},'PERMISSION_REVOKED'],
   [permission,action,{executionStopped:true},'EXECUTION_STOPPED'],
   [permission,action,{pagesVisited:20},'MAX_PAGES_REACHED']
  ];
  for(const [grant,request,state,reason] of checks){
   assert.deepEqual(evaluateAction(grant,request,state),{allowed:false,reason},scenario.id+' '+reason);
   denied++;
  }
 }
 assert.equal(denied,180);
});
