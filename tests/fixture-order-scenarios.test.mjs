import {checkScenarioOutcomes} from './helpers/order-receipt-check.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
const sha=value=>createHash('sha256').update(value).digest('hex');
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {orderScenarios,scenarioCase,scenarioResourceGrants} from '../fixtures/product-order-scenarios.mjs';
import {detectBusiness} from '../lib/phase-eh-business.mjs';

test('synthetic order catalog contains 20 distinct scoped scenarios',()=>{
 assert.equal(orderScenarios.length,20);
 assert.equal(new Set(orderScenarios.map(s=>s.id)).size,20);
 assert.equal(new Set(orderScenarios.map(s=>JSON.stringify([s.theme,s.path,s.fault]))).size,20);
 assert.equal(new Set(orderScenarios.map(s=>s.theme)).size,10);
 for(const scenario of orderScenarios){
  assert.equal(scenarioCase(scenario).id,scenario.id);
  assert.ok(scenarioResourceGrants(scenario.path).some(g=>g.path===scenario.path));
 }
 assert.throws(()=>scenarioResourceGrants('/outside'),/INVALID_SCENARIO_PATH/);
 // Verify the independent receipt checker rejects missing browsers and altered findings.
 const scenario=orderScenarios[1],outcomes=['chromium','firefox','webkit'].map(engine=>({
  id:scenario.id,engine,status:scenario.status,modelFindings:[{source:'ui',field:'totalMinor',confirmed:true}]
 }));
 checkScenarioOutcomes(scenario,outcomes);
 assert.throws(()=>checkScenarioOutcomes(scenario,outcomes.slice(1)));
 assert.throws(()=>checkScenarioOutcomes(scenario,[outcomes[0],outcomes[0],outcomes[2]]));
 const changed=structuredClone(outcomes);changed[0].modelFindings[0].source='api';
 assert.throws(()=>checkScenarioOutcomes(scenario,changed));
 const unconfirmed=structuredClone(outcomes);unconfirmed[0].modelFindings[0].confirmed=false;
 assert.throws(()=>checkScenarioOutcomes(scenario,unconfirmed));
});

// Chromium-only observation check. The full order, three-browser report and
// publication path is exercised separately by H-07.
test('20 distinct storefront scenarios reproduce their expected browser findings',{timeout:300000},async t=>{
 const executablePath=process.env.QA_EH_CHROMIUM||undefined;
 const browser=await chromium.launch(executablePath?{executablePath}:{});
 t.after(()=>browser.close());
 for(const scenario of orderScenarios){
  const shop=await createShop(scenario.theme,{fault:scenario.fault});
  const context=await browser.newContext({serviceWorkers:'block'});
  try{
   const origin=new URL(shop.url).origin;
   await context.route('**/*',route=>{
    const url=new URL(route.request().url());
    return url.origin===origin&&[scenario.path,'/api/quote'].includes(url.pathname)?
     route.continue():route.abort();
   });
   const page=await context.newPage();
   await page.goto(origin+scenario.path);
   const scope={tenantId:'tenant_a',orderId:'order_'+scenario.id,runId:'run_a'};
   const observations=[];
   for(let repeat=0;repeat<2;repeat++){
    const ui={totalMinor:Number(await page.locator('#total').getAttribute('data-value')),
     stock:Number(await page.locator('#stock').getAttribute('data-value'))};
    const api=await page.evaluate(()=>fetch('/api/quote').then(r=>r.json()));
    observations.push({scope,scenarioId:scenario.id,source:'ui',captureId:'ui-'+repeat,values:ui},
     {scope,scenarioId:scenario.id,source:'api',captureId:'api-'+repeat,values:api});
   }
   const findings=detectBusiness({scope,scenarioId:scenario.id,
    expected:scenarioCase(scenario).business.expected,observations});
   assert.deepEqual(findings.map(f=>f.source+':'+f.field).sort(),[...scenario.findings].sort(),scenario.id);
   assert.ok(findings.every(f=>f.confirmed),scenario.id);
   assert.ok(shop.hits.every(h=>h.method==='GET'),scenario.id);
   const observationReceipt={kind:'chromium-observation-only',scenario:scenario.id,scope,
    expected:scenario.findings,actual:findings.map(f=>({source:f.source,field:f.field,
     expected:f.expected,actual:f.actual,confirmed:f.confirmed}))};
   t.diagnostic(JSON.stringify({...observationReceipt,sha256:sha(JSON.stringify(observationReceipt))}));
  }finally{await context.close();await shop.close();}
 }
});
