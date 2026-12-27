import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder,executeFixtureOrder,stageDelivery,reviewDelivery,publishDelivery,runRetest} from '../lib/phase-eh-service.mjs';
import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';
import {testDeliveryReviewer} from './helpers/delivery-review.mjs';
import storeModule from '../lib/qbe-store.cjs';
import delivery from '../lib/qbe-delivery.cjs';

test('approved browser retest distinguishes fixed open and newly introduced findings',{timeout:300000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-multi-retest-'));
 const previousPolicy=process.env.QBE_LOCAL_POLICY,db=path.join(dir,'state.sqlite'),policy=path.join(dir,'policy.json');
 const store=storeModule.openStore(db),shop=await createShop(0,{fault:{uiTotal:2398,apiTotal:2398,uiStock:4}});
 const reviewer=testDeliveryReviewer(path.join(dir,'delivery-trust.json'),'tenant_a');
 t.after(async()=>{
  reviewer.restore();await shop.close();store.close();
  if(previousPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=previousPolicy;
  fs.rmSync(dir,{recursive:true,force:true});
 });
 const first={tenantId:'tenant_a',orderId:'multi_order',runId:'multi_first'},next={...first,runId:'multi_next'};
 const cases=[{id:'cart',path:'/cart',selector:'#total',business:{oracleRef:'cart-quote-v1',
  expected:{totalMinor:2400,stock:5},uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'}}];
 const executablePaths=process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{};
 const findingSet=row=>row.findings.map(f=>f.source+':'+f.field).sort();
 function configure(scope){
  fs.writeFileSync(policy,JSON.stringify({scope,storePath:db,request:{requests:20,bytes:5000000,costCents:0,freeVerified:true},
   limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 }
 async function approve(scope,version){
  configure(scope);
  const permission={environment:'local-fixture',storeVersionDigest:version,resourceGrants:fixtureResourceGrants('cart'),
   status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
   allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
  const args={store,target:shop.url,scope,permission,cases,executablePaths};
  const review=await prepareFixtureOrder(args);
  confirmTestFixtureReview(store,scope,review);
  assert.equal(store.approveFixtureExecution(scope,review.authorizationDigest,'fixture_reviewer'),true);
  return args;
 }
 assert.throws(()=>shop.setFault({uiTotal:-1}),/INVALID_FIXTURE_FAULT/);
 assert.throws(()=>shop.setFault({unknown:1}),/INVALID_FIXTURE_FAULT/);
 const initial=await approve(first,'a'.repeat(64));
 const original=(await executeFixtureOrder(initial)).audit;
 assert.equal(original.complete,true,JSON.stringify(original.results.map(({engine,status,reason})=>({engine,status,reason}))));
 assert.equal(original.results.length,3);
 for(const row of original.results){
  assert.equal(row.status,'unexpected');
  assert.deepEqual(findingSet(row),['api:totalMinor','ui:stock','ui:totalMinor']);
  assert.ok(row.findings.every(f=>f.confirmed));
 }
 const pending=await stageDelivery(original,{directory:path.join(dir,'original.pending'),site:'Controlled shop',
  executablePath:executablePaths.chromium});
 assert.equal(reviewDelivery({store,scope:first,pending:pending.directory,scopeDigest:pending.scopeDigest,
  proof:reviewer.proof(first,pending)}),true);
 const published=publishDelivery({store,scope:first,pending:pending.directory,destination:path.join(dir,'original.delivered'),
  scopeDigest:pending.scopeDigest});
 assert.equal(delivery.inspectPackage(published.destination),pending.digest);
 const changed={uiTotal:2399,apiStock:4};shop.setFault(changed);changed.uiTotal=2400;
 const approved=await approve(next,'b'.repeat(64));
 const args={store,originalScope:first,originalDirectory:published.destination,originalDigest:published.digest,
  scopeDigest:pending.scopeDigest,retestRun:next.runId,target:shop.url,permission:approved.permission,cases,executablePaths};
 const result=await runRetest(args);
 assert.equal(result.claimConsumed,true);assert.equal(result.audit.complete,true);
 for(const row of result.audit.results){
  assert.deepEqual(findingSet(row),['api:stock','ui:totalMinor']);
  assert.ok(row.findings.every(f=>f.confirmed));
  const compared=result.comparison.filter(c=>c.id===row.id&&c.engine===row.engine);
  assert.equal(compared.length,4);
  assert.deepEqual(compared.map(c=>c.status).sort(),['new','open','resolved','resolved']);
  assert.equal(new Set(compared.map(c=>c.findingKey)).size,4);
 }
 assert.equal(result.comparison.length,12);
 await assert.rejects(runRetest(args),/RETEST_ALREADY_USED/);
 assert.ok(shop.hits.every(h=>['GET','HEAD'].includes(h.method)));
});
