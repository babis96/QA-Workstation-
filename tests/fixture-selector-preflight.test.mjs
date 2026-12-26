import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';

test('preflight checks actual selectors and blocks ambiguous activation',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-preflight-selectors-')),policy=path.join(dir,'policy.json');
 const prior=process.env.QBE_LOCAL_POLICY,shop=await createShop(0),database=path.join(dir,'state.sqlite');
 const store=storeModule.openStore(database);
 t.after(async()=>{await shop.close();store.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const makeArgs=(runId,selector)=>{
  const scope={tenantId:'tenant_a',orderId:'order_a',runId};
  fs.writeFileSync(policy,JSON.stringify({scope,storePath:database,request:{requests:20,bytes:5000000,costCents:0,freeVerified:true},
   limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
  return {store,target:shop.url,scope,cases:[{id:'cart',path:'/cart',selector}],
   executablePaths:process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{},
   permission:{environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
    expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10}};
 };
 const ambiguous=makeArgs('ambiguous','a');
 await assert.rejects(prepareFixtureOrder(ambiguous),/ONBOARDING_PREFLIGHT_FAILED/);
 const review=store.getOnboardingResult(ambiguous.scope);
 assert.equal(review.preflightVerified,false);
 assert.ok(store.pendingOnboardingExceptions(ambiguous.scope).some(e=>e.code==='selectors_required'));
 assert.throws(()=>store.approveFixtureExecution(ambiguous.scope,review.authorizationDigest,'reviewer'),/review_required/);
 const hits=shop.hits.length;await assert.rejects(executeFixtureOrder(ambiguous),/approval_required/);assert.equal(shop.hits.length,hits);
 const valid=makeArgs('valid','#total'),good=await prepareFixtureOrder(valid);
 assert.equal(good.preflightVerified,true);assert.equal(store.pendingOnboardingExceptions(valid.scope).length,0);
 assert.equal(store.approveFixtureExecution(valid.scope,good.authorizationDigest,'reviewer'),true);
});
