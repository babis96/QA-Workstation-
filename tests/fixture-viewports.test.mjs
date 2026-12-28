import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fixtureViewports,STANDARD_VIEWPORTS,fixtureIdentity} from '../lib/fixture-viewports.mjs';
import {createT013Shop} from '../fixtures/ecja-t013-shop.mjs';
import {prepareEcjaCase,runEcjaCase} from '../lib/ecja-runner-registry.mjs';
import {planEcja} from '../lib/ecja-plan.mjs';
import {dashboardSnapshot,stageDelivery} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';
test('viewport dimensions are bounded and uniquely identified',()=>{
 assert.equal(fixtureViewports(STANDARD_VIEWPORTS).length,4);
 assert.throws(()=>fixtureViewports([STANDARD_VIEWPORTS[0],STANDARD_VIEWPORTS[0]]),/VIEWPORTS_INVALID/);
 assert.throws(()=>fixtureViewports([{width:1,height:1}]),/VIEWPORTS_INVALID/);
 assert.notEqual(fixtureIdentity('chromium',STANDARD_VIEWPORTS[0],STANDARD_VIEWPORTS,'t013'),
  fixtureIdentity('chromium',STANDARD_VIEWPORTS[1],STANDARD_VIEWPORTS,'t013'));
 assert.notEqual(fixtureIdentity('chromium',STANDARD_VIEWPORTS[0],STANDARD_VIEWPORTS,'t013'),
  fixtureIdentity('webkit',STANDARD_VIEWPORTS[0],STANDARD_VIEWPORTS,'t013'));
});
test('four approved viewports run in three browsers and unavailable engines remain visible',{timeout:300000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-matrix-')),prior=process.env.QBE_LOCAL_POLICY;
 const store=storeModule.openStore(path.join(dir,'state.sqlite')),shop=await createT013Shop();
 t.after(async()=>{await shop.close();store.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const scope={tenantId:'tenant_a',orderId:'order_matrix',runId:'run_matrix'},policy=path.join(dir,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:path.join(dir,'state.sqlite'),
  request:{requests:1000,bytes:20000000,costCents:0,freeVerified:true},
  limits:{requests:100000,bytes:2000000000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('t013'),status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
  allowedOrigins:[new URL(shop.url).origin],scope,maxPages:30};
 const chromium=process.env.QA_EH_CHROMIUM;
 const args={store,scope,target:shop.url,permission,viewports:STANDARD_VIEWPORTS,executablePaths:chromium?{chromium}:{}};
 const review=await prepareEcjaCase('ECJA-T013',args);
 confirmTestFixtureReview(store,scope,review,'reviewer');
 store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer');
 await assert.rejects(runEcjaCase('ECJA-T013',{...args,viewports:[STANDARD_VIEWPORTS[0]]}),/approval_required/);
 const {audit,executionReceipts}=await runEcjaCase('ECJA-T013',args);
 assert.equal(audit.complete,true);assert.equal(audit.results.length,12);assert.equal(audit.usage.pages,24);
 assert.equal(new Set(audit.results.map(r=>r.identity)).size,12);
 const snapshot=dashboardSnapshot(audit);
 assert.equal(new Set(snapshot.results.map(r=>r.project)).size,12);
 const staged=await stageDelivery(audit,{directory:path.join(dir,'matrix.pending'),executablePath:chromium});
 const manifest=JSON.parse(fs.readFileSync(path.join(staged.directory,'receipt.json'),'utf8'));
 assert.equal(manifest.viewports.length,4);assert.equal(manifest.results.length,12);
 assert.match(fs.readFileSync(path.join(staged.directory,'index.html'),'utf8'),/chromium@390x844/);
 const receipt=executionReceipts.find(r=>r.payload.project==='chromium'&&r.payload.viewport.width===390);
 const context={scope,scopeRevision:audit.scopeRevision,viewport:STANDARD_VIEWPORTS[1],receipts:[receipt]};
 assert.equal(planEcja({adapter:'Shopify',capabilities:[],selectors:{}},'chromium',context).coverage.counts.passed,1);
 assert.throws(()=>planEcja({adapter:'Shopify',capabilities:[],selectors:{}},'chromium',
  {...context,viewport:STANDARD_VIEWPORTS[0]}),/SCOPE_MISMATCH/);
 await assert.rejects(stageDelivery({...audit,results:audit.results.slice(1)},
  {directory:path.join(dir,'missing')}),/FIXTURE_RETEST_BINDING_INVALID/);
 const missing=await runEcjaCase('ECJA-T013',{...args,executablePaths:{...args.executablePaths,firefox:path.join(dir,'missing-firefox')}});
 assert.equal(missing.audit.complete,false);
 assert.equal(missing.audit.results.filter(r=>r.reason==='ENGINE_UNAVAILABLE').length,4);
 assert.equal(missing.audit.results.filter(r=>r.status==='skipped').length,4);
 await assert.rejects(stageDelivery(missing.audit,{directory:path.join(dir,'incomplete')}) ,/INCOMPLETE_FIXTURE_AUDIT/);
});
