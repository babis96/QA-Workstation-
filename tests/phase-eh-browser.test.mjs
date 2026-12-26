import {orderScenarios,scenarioCase,scenarioResourceGrants} from '../fixtures/product-order-scenarios.mjs';
import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createHmac} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {checkPrintedResults} from './helpers/printed-result-check.mjs';
import {verifyPrintedCaptures} from './helpers/pdf-capture-check.mjs';
import {checkOrderReceipt} from './helpers/order-receipt-check.mjs';
import {checkPrintedFindings} from './helpers/printed-finding-check.mjs';
import {createShop,shopThemes} from '../fixtures/phase-eh-shops.mjs';
import {createPlatformBenchmark,platformSamples} from '../fixtures/platform-benchmark.mjs';
import {discoverFixture,resolveReadSelector,applyCookieDecision} from '../lib/phase-eh-discovery.mjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import {chromium} from 'playwright';
import {auditFixture,prepareFixtureOrder,executeFixtureOrder,dashboardSnapshot,stageDelivery,publishDelivery,runRetest} from '../lib/phase-eh-service.mjs';
import {checkDeliveryVisual} from '../lib/phase-eh-visual.mjs';
import storeModule from '../lib/qbe-store.cjs';
import delivery from '../lib/qbe-delivery.cjs';
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const executablePath=process.env.QA_EH_CHROMIUM||undefined;
const cases=[{id:'cart',path:'/cart',selector:'#total',business:{oracleRef:'cart-quote-v1',expected:{totalMinor:2400,stock:5},
 uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'}}];
let root,shop,store,audit,stage,output,oldPolicy;
// Explicit synthetic reviewer used only by the fixture tests.
async function reviewFixture(args){
 const review=await prepareFixtureOrder(args);
 confirmTestFixtureReview(store,args.scope,review);
 assert.equal(store.approveFixtureExecution(args.scope,review.authorizationDigest,'fixture_reviewer'),true);
 return review;
}

function policy(currentScope=scope){
 const f=path.join(root,'policy.json');
 fs.writeFileSync(f,JSON.stringify({scope:currentScope,storePath:path.join(root,'state.sqlite'),
  request:{requests:20,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=f;
}
before(async()=>{
 root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-eh-browser-'));oldPolicy=process.env.QBE_LOCAL_POLICY;
 policy();store=storeModule.openStore(path.join(root,'state.sqlite'));
 shop=await createShop(0,{fault:true});
});
after(async()=>{
 await shop?.close();store?.close();
 if(oldPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=oldPolicy;
 if(root)fs.rmSync(root,{recursive:true,force:true});
});
test('F-08 ten controlled storefronts are discovered without per-shop code changes',{timeout:300000},async()=>{
 const benchmark=await createPlatformBenchmark(),matrix={};
 try{
  for(const [index,sample] of platformSamples.entries()){
   const observed=await discoverFixture(benchmark.url+'/theme/'+index,{limit:1,executablePath});
   assert.equal(observed.errors.length,0,'benchmark navigation '+index);
   assert.equal(observed.platform.platform,sample.expected,'benchmark platform '+index);
   if(sample.matches)assert.deepEqual([...observed.platform.matches].sort(),[...sample.matches].sort(),'benchmark ambiguity '+index);
   const bucket=matrix[sample.expected]||{total:0,correct:0};bucket.total++;bucket.correct++;matrix[sample.expected]=bucket;
  }
  assert.equal(platformSamples.length,20);
  console.log('PLATFORM_BENCHMARK '+JSON.stringify(matrix));
 }finally{await benchmark.close();}
 assert.equal(shopThemes.length,10);
 for(let i=0;i<10;i++){
  const fixture=await createShop(i);
  try{
   const r=await discoverFixture(fixture.url,{limit:5,oracles:{product:'Approved product identity'},executablePath});
   assert.equal(r.platform.platform,shopThemes[i],'platform '+i);
   assert.equal(r.errors.length,0,'navigation '+i);
   assert.equal(r.pages.length,5,'pages '+i);
   assert.ok(r.cases.some(c=>c.id==='product'));
   assert.ok(r.pages.every(p=>new URL(p.url).origin===new URL(fixture.url).origin));
   assert.ok(r.pages.every(p=>p.context.automaticConsent===false));
   assert.ok(fixture.hits.every(h=>['GET','HEAD'].includes(h.method)));
   if(i===0)await withReservedRunner(fixture.url,async runner=>{
    const browser=await chromium.launch(executablePath?{executablePath}:{});
    try{
     const context=await browser.newContext({serviceWorkers:'block'});await runner.guard(context);
     const page=await context.newPage();await page.goto(fixture.url);
     const selector=await resolveReadSelector(page,{primary:'#old-cart',alternatives:['a[data-cart]'],fingerprint:{tag:'a',name:'Cart'}});
     assert.equal(selector.status,'fallback');assert.equal(selector.executionAuthorized,false);
     await assert.rejects(applyCookieDecision(page,fixture.url,{selector:'button[data-cookie-reject]',decision:'reject',approved:false}));
     await applyCookieDecision(page,fixture.url,{selector:'button[data-cookie-reject]',decision:'reject',approved:true});
     assert.equal(await page.locator('[data-cookie-banner]').count(),0);
    }finally{await browser.close();}
   });
  }finally{await fixture.close();}
 }
});
test('H-03 Chromium Firefox and WebKit execute scoped UI and API checks',{timeout:300000},async()=>{
 const permission={environment:'local-fixture',storeVersionDigest:'a'.repeat(64),resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
  allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
 const args={store,target:shop.url,scope,permission,executablePaths:executablePath?{chromium:executablePath}:{},cases};
 await assert.rejects(executeFixtureOrder(args),/approval_required/);
 await reviewFixture(args);
 const result=await executeFixtureOrder(args);
 audit=result.audit;assert.equal(result.onboarding.state,'fixture_execution_approved');
 assert.equal(store.getOnboardingResult(scope).state,'fixture_execution_approved');
 assert.equal(audit.complete,true,JSON.stringify(audit.results.map(({engine,status,reason})=>({engine,status,reason}))));
 assert.equal(audit.results.length,3);
 assert.deepEqual(audit.results.map(r=>r.engine),['chromium','firefox','webkit']);
 assert.ok(audit.results.every(r=>r.status==='unexpected'&&r.findings.length===2&&r.findings.every(f=>f.confirmed)));
 assert.equal(audit.images.length,6);
 assert.ok(shop.hits.every(h=>['GET','HEAD'].includes(h.method)));
});
test('H-04 dashboard reports measured progress and browser attribution',()=>{
 const snapshot=dashboardSnapshot(audit);assert.equal(snapshot.percent,100);
 assert.equal(snapshot.counts.unexpected,3);assert.equal(new Set(snapshot.results.map(r=>r.engine)).size,3);
});
test('H-05 bilingual PDF and screenshot package is staged privately',{timeout:300000},async()=>{
 const prior=audit.results[0].reason;
 audit.results[0].reason='FORGED_REASON';
 try{
  await assert.rejects(stageDelivery(audit,{directory:path.join(root,'forged.pending'),executablePath}),/BINDING_INVALID/);
 }finally{audit.results[0].reason=prior;}

 await assert.rejects(stageDelivery({...audit,images:audit.images.slice(1)},
  {directory:path.join(root,'missing.pending'),site:'Controlled shop',executablePath}),/FIXTURE_RETEST_BINDING_INVALID/);
 await assert.rejects(stageDelivery({...audit,images:[...audit.images,audit.images[0]]},
  {directory:path.join(root,'duplicate.pending'),site:'Controlled shop',executablePath}),/FIXTURE_RETEST_BINDING_INVALID/);
 const images=audit.images;
 try{
  audit.images=images.slice(1);
  await assert.rejects(stageDelivery(audit,{directory:path.join(root,'missing-bound.pending'),executablePath}),/FIXTURE_RETEST_BINDING_INVALID/);
  audit.images=[...images,images[0]];
  await assert.rejects(stageDelivery(audit,{directory:path.join(root,'duplicate-bound.pending'),executablePath}),/FIXTURE_RETEST_BINDING_INVALID/);
 }finally{audit.images=images;}
 stage=await stageDelivery(audit,{directory:path.join(root,'order.pending'),site:'Controlled shop',executablePath});
 const receipt=JSON.parse(fs.readFileSync(path.join(stage.directory,'receipt.json')));
 const provenance=receipt.captureProvenance;
 assert.equal(provenance.length,6);
 assert.equal(new Set(provenance.map(p=>p.findingId)).size,6);
 assert.deepEqual(receipt.resultModel, dashboardSnapshot(audit).resultModel);
 output=stage.directory;
 assert.equal(delivery.inspectPackage(output),stage.digest);
 for(const lang of ['el','en']){
  assert.ok(fs.statSync(path.join(output,'premium-'+lang+'.pdf')).size>1000);
  const html=fs.readFileSync(path.join(output,'premium-'+lang+'.html'),'utf8');
  assert.match(html,/SYNTHETIC DEMO/);
  assert.ok(html.includes(receipt.resultModel.digest));
  const raw=execFileSync('pdftotext',['-layout',path.join(output,'premium-'+lang+'.pdf'),'-'],{encoding:'utf8'});
  checkPrintedResults(raw,receipt.resultModel,lang);
  const matches=await verifyPrintedCaptures({pdf:path.join(output,'premium-'+lang+'.pdf'),directory:output,provenance,executablePath});
  assert.equal(matches.length,new Set(provenance.map(c=>c.sha256)).size);
  const printedFindings=execFileSync('pdftotext',['-raw',path.join(output,'premium-'+lang+'.pdf'),'-'],{encoding:'utf8',maxBuffer:24*1024*1024});
  checkPrintedFindings({raw:printedFindings,html,audit,provenance,lang});
  const printed=raw.replace(/\s+/g,'');
  assert.ok(printed.includes(receipt.resultModel.digest));
  for(const entry of receipt.resultModel.entries)for(const value of [entry.caseId,entry.profile,entry.source]){
   assert.ok(html.includes(value),'Missing HTML value '+value);
   assert.ok(printed.includes(value),'Missing printed value '+value);
  }
 }
 assert.equal(fs.readdirSync(output).filter(n=>n.startsWith('evidence-')).length,3);
});
test('H-06 publication requires approval bound to the exact package',()=>{
 assert.throws(()=>publishDelivery({store,scope,pending:output,destination:path.join(root,'published'),scopeDigest:stage.scopeDigest}),/approval_required/);
 assert.equal(store.approveDelivery(scope,stage.digest,'operator_a'),true);
 assert.equal(store.getDeliveryApproval({...scope,tenantId:'other'},stage.digest),null);
});
test('H-07 private delivery publishes atomically and completes 20 synthetic orders',{timeout:900000},async t=>{
 const destination=path.join(root,'published');
 assert.throws(()=>publishDelivery({store,scope,pending:output,destination,scopeDigest:'0'.repeat(64)}),/SCOPE_MISMATCH/);
 const result=publishDelivery({store,scope,pending:output,destination,scopeDigest:stage.scopeDigest});
 output=result.destination;assert.equal(fs.existsSync(stage.directory),false);
 assert.equal(delivery.inspectPackage(output),stage.digest);
 assert.throws(()=>publishDelivery({store,scope,pending:output,destination,scopeDigest:stage.scopeDigest}),/DESTINATION/);
 const started=Date.now();let completed=0;
 shop.setFault(false);
 try{
  for(const [index,scenario] of orderScenarios.entries()){
   const suffix=String(index+1).padStart(2,'0'),order={tenantId:'tenant_a',orderId:'pilot_'+suffix,runId:'pilot_run_'+suffix};
   const fixture=await createShop(scenario.theme,{fault:scenario.fault});
   try{
    policy(order);
    assert.equal(store.createFixtureOrder(order),true);
    store.advanceFixtureOrder(order,'reviewed');
    const key='0123456789abcdef0123456789abcdef';
    const raw=JSON.stringify({mode:'fixture',type:'fixture.payment',eventId:'pay_'+suffix,orderId:order.orderId,
     timestamp:Date.now(),amountCents:9900,currency:'EUR'});
    assert.equal(store.applyFixturePayment(order,raw,createHmac('sha256',key).update(raw).digest('hex'),key),true);
    const permission={environment:'local-fixture',resourceGrants:scenarioResourceGrants(scenario.path),
     status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
     allowedOrigins:[new URL(fixture.url).origin],scope:order,maxPages:10};
    const args={store,target:fixture.url,scope:order,permission,cases:[scenarioCase(scenario)],
     executablePaths:executablePath?{chromium:executablePath}:{}};
    await reviewFixture(args);
    const result=await executeFixtureOrder(args);
    assert.equal(result.audit.complete,true,scenario.id);
    for(const row of result.audit.results){
     assert.equal(row.status,scenario.status,scenario.id+' '+row.engine);
     assert.deepEqual(row.findings.map(f=>f.source+':'+f.field).sort(),[...scenario.findings].sort(),scenario.id);
     assert.ok(row.findings.every(f=>f.confirmed),scenario.id);
    }
    const packageInfo=await stageDelivery(result.audit,{directory:path.join(root,'pilot_'+suffix+'.pending'),
     site:'Controlled shop',executablePath});
    store.approveDelivery(order,packageInfo.digest,'fixture_operator');
    const published=publishDelivery({store,scope:order,pending:packageInfo.directory,
     destination:path.join(root,'pilot_'+suffix+'.delivered'),scopeDigest:packageInfo.scopeDigest});
    assert.equal(delivery.inspectPackage(published.destination),packageInfo.digest);
    const orderEvidence=await checkOrderReceipt({scenario,scope:order,directory:published.destination,digest:packageInfo.digest,executablePath});
    store.advanceFixtureOrder(order,'fixture-completed');
    assert.equal(store.getFixturePaymentStatus(order).state,'fixture-completed');
    t.diagnostic(JSON.stringify(orderEvidence));
    completed++;
   }finally{await fixture.close();}
  }
 }finally{policy(scope);shop.setFault(true);}
 assert.equal(completed,20);t.diagnostic('Synthetic orders '+completed+'/20, elapsed '+(Date.now()-started)+' ms; operator time unmeasured');
});
test('H-08 one scoped retest checks fixes after approved delivery',{timeout:300000},async()=>{
 const nextScope={...scope,runId:'retest_a'};
 policy(nextScope);shop.setFault(false);
 const args={store,originalScope:scope,originalDirectory:output,originalDigest:stage.digest,
  scopeDigest:stage.scopeDigest,retestRun:'retest_a',target:shop.url,cases,
  permission:{environment:'local-fixture',storeVersionDigest:'b'.repeat(64),resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
   allowedOrigins:[new URL(shop.url).origin],scope:nextScope,maxPages:10},
  executablePaths:executablePath?{chromium:executablePath}:{}};
 await reviewFixture({store,target:shop.url,scope:nextScope,permission:args.permission,cases,executablePaths:args.executablePaths});
 const result=await runRetest(args);
 assert.ok(result.comparison.every(r=>r.status==='resolved'));
 assert.ok(result.audit.results.every(r=>r.status==='expected'));
 await assert.rejects(runRetest(args),/RETEST_ALREADY_USED/);
 assert.throws(()=>store.claimRetest({...scope,tenantId:'other'},stage.digest,'retest_b',stage.scopeDigest),/not_eligible/);
});
test('E-07 actual EL and EN PDFs pass physical page, font and raster checks',{timeout:300000},()=>{
 for(const lang of ['el','en']){
  const visual=checkDeliveryVisual(path.join(output,'premium-'+lang+'.pdf'),lang,path.join(root,'visual-'+lang));
  assert.ok(visual.pages>=1);
 }
});
