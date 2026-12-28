import test from 'node:test';
import assert from 'node:assert/strict';
import intake from '../lib/qbe-intake.cjs';
import orderScope from '../lib/fixture-order-scope.cjs';

const order={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
function accepted(overrides={}){
 const draft=intake.draftIntake({domain:'https://shop.example/',
  urls:['https://shop.example/cart','https://shop.example/product'],
  skus:['SKU-1','SKU-2'],journeys:['cart','checkout'],language:'en',
  currency:'EUR',environment:'local-fixture',retests:0,...overrides});
 return {...draft,scope:{...order}};
}
test('accepted assignment quantities determine the order quote scope',()=>{
 const plan=accepted(),scope=orderScope.fixtureOrderScope(plan,order,[]);
 assert.deepEqual(scope,{domains:1,languages:1,currencies:1,environments:1,urls:2,skus:2,journeys:2,retests:0});
 assert.deepEqual(scope,plan.quote.scope);
 assert.notDeepEqual(scope,{domains:1,languages:1,currencies:1,environments:1,urls:30,skus:5,journeys:3,retests:1});
 const smaller=accepted({urls:['https://shop.example/cart'],skus:['SKU-1'],journeys:['cart'],retests:1});
 assert.deepEqual(orderScope.fixtureOrderScope(smaller,order,[]),smaller.quote.scope);
});
test('foreign, changed and oversized accepted assignments are rejected',()=>{
 const plan=accepted();
 assert.throws(()=>orderScope.fixtureOrderScope(plan,{...order,tenantId:'tenant_b'},[]),/SCOPE_INVALID/);
 assert.throws(()=>orderScope.fixtureOrderScope({...plan,environment:'production'},order,[]),/SCOPE_INVALID/);
 assert.throws(()=>orderScope.fixtureOrderScope({...plan,skus:['SKU-1']},order,[]),/QUOTE_MISMATCH/);
 assert.throws(()=>orderScope.fixtureOrderScope({...plan,quote:{...plan.quote,priceCents:1}},order,[]),/QUOTE_MISMATCH/);
 assert.throws(()=>orderScope.fixtureOrderScope({...plan,urls:Array(31).fill('x').map((_,i)=>String(i))},order,[]),/SCOPE_LIMIT/);
 assert.throws(()=>orderScope.fixtureOrderScope({...plan,skus:['SKU-1','SKU-1']},order,[]),/SCOPE_INVALID/);
});
test('unbound loopback harness scope is limited to its synthetic cases',()=>{
 const cases=[{path:'/cart',business:{expected:{sku:'A'}}},{path:'/product',business:{expected:{sku:'B'}}},{path:'/cart'}];
 assert.deepEqual(orderScope.fixtureOrderScope(null,order,cases),
  {domains:1,languages:1,currencies:1,environments:1,urls:2,skus:2,journeys:1,retests:0});
 assert.throws(()=>orderScope.fixtureOrderScope(null,order,[]),/SCOPE_INVALID/);
 assert.throws(()=>orderScope.fixtureOrderScope(null,order,Array.from({length:6},(_,i)=>
  ({path:'/cart',business:{expected:{sku:String(i)}}}))),/SCOPE_LIMIT/);
});
