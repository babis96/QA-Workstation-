import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createShop} from '../../fixtures/phase-eh-shops.mjs';
import {STANDARD_VIEWPORTS} from '../../lib/fixture-viewports.mjs';
import {prepareFixtureOrder,assertFixtureOrderAuthorized,executeFixtureOrder,dashboardSnapshot,stageDelivery} from '../../lib/phase-eh-service.mjs';
import storeModule from '../../lib/qbe-store.cjs';
import {confirmTestFixtureReview} from './fixture-review.mjs';

export async function checkJourneyMatrix(chromium,localChromiumOnly=false){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-journey-matrix-')),prior=process.env.QBE_LOCAL_POLICY;
 const scope={tenantId:'tenant_a',orderId:'journey_order',runId:'journey_run'},file=path.join(dir,'state.sqlite');
 const store=storeModule.openStore(file),shop=await createShop(0);
 try{
  const policy=path.join(dir,'policy.json');
  fs.writeFileSync(policy,JSON.stringify({scope,storePath:file,request:{requests:1000,bytes:20000000,costCents:0,freeVerified:true},
   limits:{requests:100000,bytes:2000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
  const paths=['/','/product','/cart','/checkout'];
  const resourceGrants=[
   ...['preflight','execution'].flatMap(purpose=>paths.map((route,i)=>({
    id:purpose+'_page_'+i,purpose,kind:'page',path:route,methods:['GET'],maxUses:200
   }))),
   {id:'execution_api',purpose:'execution',kind:'api',path:'/api/quote',methods:['GET'],maxUses:200}
  ];
  const permission={environment:'local-fixture',resourceGrants,status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
   allowedOrigins:[new URL(shop.url).origin],scope,maxPages:200};
  const business={oracleRef:'cart-quote-v1',expected:{totalMinor:2400,stock:5},
   uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'};
  const cases=[
   {id:'product',path:'/product',selector:'#total',business},
   {id:'cart',path:'/cart',selector:'#total',business,transition:{fromCaseId:'product',selector:'a[data-cart]'}},
   {id:'checkout',path:'/checkout',selector:'#total',business,transition:{fromCaseId:'cart',selector:'a[data-checkout]'}}
  ];
  const executablePaths=chromium?{chromium}:{};
  const args={store,target:shop.url,scope,permission,cases,viewports:STANDARD_VIEWPORTS,executablePaths};
  const review=await prepareFixtureOrder(args);
  confirmTestFixtureReview(store,scope,review);
  assert.equal(store.approveFixtureExecution(scope,review.authorizationDigest,'fixture_reviewer'),true);
  assert.throws(()=>assertFixtureOrderAuthorized({...args,cases:cases.map((c,i)=>i===1?
   {...c,transition:{fromCaseId:'product',selector:'a[data-checkout]'}}:c)}),/approval_required/);
  const pathsToRun=localChromiumOnly?{...executablePaths,firefox:path.join(dir,'missing-firefox'),webkit:path.join(dir,'missing-webkit')}:executablePaths;
  const {audit}=await executeFixtureOrder({...args,executablePaths:pathsToRun});
  const expected=localChromiumOnly?12:36;
  assert.equal(audit.results.filter(r=>r.status==='expected').length,expected,
   JSON.stringify(audit.results.filter(r=>r.status!=='expected').map(r=>[r.identity,r.reason])));
  assert.equal(audit.complete,!localChromiumOnly);
  assert.ok(audit.plannerCases.some(c=>c.testId==='QCA-CHECKOUT-001'));
  const snapshot=dashboardSnapshot(audit);
  assert.equal(snapshot.total,36);
  for(const viewport of STANDARD_VIEWPORTS)for(const engine of localChromiumOnly?['chromium']:['chromium','firefox','webkit']){
   const rows=audit.results.filter(r=>r.engine===engine&&r.viewport.width===viewport.width);
   assert.deepEqual(rows.map(r=>r.id),['product','cart','checkout']);
   assert.ok(rows.every(r=>r.status==='expected'&&r.apiStatus==='passed'));
  }
  assert.ok(shop.hits.filter(h=>h.path==='/checkout').length>=expected/3);
  assert.ok(shop.hits.every(h=>['GET','HEAD'].includes(h.method)));
  if(!localChromiumOnly){
   const staged=await stageDelivery(audit,{directory:path.join(dir,'journey.pending'),executablePath:chromium});
   const html=fs.readFileSync(path.join(staged.directory,'index.html'),'utf8');
   for(const engine of ['chromium','firefox','webkit'])for(const v of STANDARD_VIEWPORTS)
    assert.ok(html.includes(engine+'@'+v.width+'x'+v.height));
   const manifest=JSON.parse(fs.readFileSync(path.join(staged.directory,'receipt.json'),'utf8'));
   assert.equal(manifest.outcomes.length,36);assert.equal(manifest.viewports.length,4);
  }
  return {expected,profiles:localChromiumOnly?4:12};
 }finally{
  await shop.close();store.close();
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;
  fs.rmSync(dir,{recursive:true,force:true});
 }
}
