import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import {summarizeFixtureFindings,compareFixtureFindings} from '../lib/competitive-retest.mjs';
import storeModule from '../lib/qbe-store.cjs';
test('fixture retest compares actual Chromium observations and leaves missing engines unverified',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-retest-browser-')),policy=path.join(dir,'policy.json');
 const prior=process.env.QBE_LOCAL_POLICY,shop=await createShop(0,{fault:true});
 const store=storeModule.openStore(path.join(dir,'state.sqlite'));
 t.after(async()=>{await shop.close();store.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const cases=[{id:'cart',path:'/cart',selector:'#total',business:{oracleRef:'cart-quote-v1',expected:{totalMinor:2400,stock:5},
  uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'}}];
 async function capture(runId,version){
  const scope={tenantId:'tenant_a',orderId:'order_a',runId};
  fs.writeFileSync(policy,JSON.stringify({scope,storePath:path.join(dir,'state.sqlite'),
   request:{requests:20,bytes:5000000,costCents:0,freeVerified:true},
   limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
  const permission={environment:'local-fixture',storeVersionDigest:version,resourceGrants:fixtureResourceGrants('cart'),
   status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
  const args={store,target:shop.url,scope,permission,cases,
   executablePaths:process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{}};
  const review=await prepareFixtureOrder(args);
  confirmTestFixtureReview(store,scope,review,'reviewer');
  assert.equal(store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer'),true);
  return (await executeFixtureOrder(args)).audit;
 }
 const original=await capture('run_old','a'.repeat(64));
 const failed=original.results.find(r=>r.engine==='chromium');
 assert.equal(failed.status,'unexpected',JSON.stringify(original.results));
 assert.equal(failed.reason,'FINANCIAL_FIELD_MISMATCH');
 assert.ok(failed.causes.some(c=>c.field==='totalMinor'&&c.source==='ui'&&c.confirmed));
 assert.ok(failed.causes.some(c=>c.field==='totalMinor'&&c.source==='api'&&c.confirmed));
 assert.ok(failed.causes.every(c=>c.reason!=='SELECTOR_UNRESOLVED'));
 shop.setFault(false);
 const current=await capture('run_new','b'.repeat(64));
 assert.equal(current.results.find(r=>r.engine==='chromium').status,'expected');
 const summary=a=>({...a,summaryVersion:2,results:summarizeFixtureFindings(a.results)});
 const compared=compareFixtureFindings(summary(original),summary(current));
 const chromium=compared.filter(r=>r.engine==='chromium');
 assert.ok(chromium.length>0);assert.ok(chromium.every(r=>r.status==='resolved'));
 for(const row of current.results.filter(r=>r.status==='skipped')){
  const matching=compared.filter(c=>c.identity===row.identity);
  assert.ok(matching.length);assert.ok(matching.every(c=>c.status==='unverified'));
 }
});
