import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';
import {prepareFixtureOrder,executeFixtureOrder,assertFixtureAuditIntegrity,stageDelivery,dashboardSnapshot} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';

test('actual partial fixture audits reject changed observations and capture bytes',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-audit-binding-'));
 const prior=process.env.QBE_LOCAL_POLICY,shop=await createShop(0,{fault:true});
 const database=path.join(dir,'state.sqlite'),store=storeModule.openStore(database);
 t.after(async()=>{store.close();await shop.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},policy=path.join(dir,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:database,
  request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
  expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
 const args={store,target:shop.url,scope,permission,cases:[{id:'cart',path:'/cart',selector:'#total',
  business:{oracleRef:'cart-quote-v1',expected:{totalMinor:2400,stock:5},
   uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'}}],
  executablePaths:{...(process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{}),
   firefox:path.join(dir,'absent-firefox'),webkit:path.join(dir,'absent-webkit')}};
 const review=await prepareFixtureOrder(args);
 confirmTestFixtureReview(store,scope,review);
 assert.equal(store.approveFixtureExecution(scope,review.authorizationDigest,'fixture_reviewer'),true);
 const {audit}=await executeFixtureOrder(args);
 assert.equal(audit.complete,false);
 assert.equal(audit.results.filter(r=>r.status==='skipped').length,2);
 assert.ok(audit.images.length>0);
 const snapshot=dashboardSnapshot(audit);
 assert.equal(snapshot.total,3);assert.equal(snapshot.completed,1);
 assert.equal(snapshot.resultModel.entries.filter(r=>r.source==='browser'||r.source==='api').length,6);
 assert.ok(snapshot.resultModel.entries.some(r=>r.source==='planner'&&r.status==='blocked'));
 assert.equal(snapshot.resultModel.entries.filter(r=>r.source==='api'&&r.status==='failed').length,1);
 assert.equal(snapshot.resultModel.entries.filter(r=>r.source==='browser'&&r.status==='blocked').length,2);

 assert.equal(assertFixtureAuditIntegrity(audit),true);
 assert.throws(()=>assertFixtureAuditIntegrity({...audit}),/BINDING_INVALID/);
 const reason=audit.results[0].reason;
 audit.results[0].reason='forged';
 assert.throws(()=>assertFixtureAuditIntegrity(audit),/BINDING_INVALID/);
 audit.results[0].reason=reason;
 assert.equal(assertFixtureAuditIntegrity(audit),true);
 audit.images[0].bytes[8]^=1;
 assert.throws(()=>assertFixtureAuditIntegrity(audit),/BINDING_INVALID/);
 audit.images[0].bytes[8]^=1;
 assert.equal(assertFixtureAuditIntegrity(audit),true);
 await assert.rejects(stageDelivery(audit,{directory:path.join(dir,'pending')}),/INCOMPLETE_FIXTURE_AUDIT/);
});
