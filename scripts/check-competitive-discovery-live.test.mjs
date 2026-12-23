import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
const exec=promisify(execFile);
test('competitive discovery uses real guarded Chromium and consumes reservation',{timeout:90000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'competitive-discovery-'));
 const hits=[];
 const server=createServer((req,res)=>{
  hits.push([req.method,req.url]);
  res.setHeader('content-type','text/html');
  res.end('<!doctype html><html><head><title>Fixture</title><meta name="generator" content="WooCommerce"></head><body><input type="search"><a href="/product/demo">Product</a><a href="/cart">Cart</a><a href="/checkout">Checkout</a><a href="/product/demo?private=1">Query</a><a href="https://example.invalid/">External</a><script>fetch("/mutation",{method:"POST"}).catch(()=>{})</script></body></html>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const storePath=join(dir,'store.sqlite'),policyPath=join(dir,'policy.json');
 writeFileSync(policyPath,JSON.stringify({storePath,scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:10,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:10,bytes:1000000,active:1}}));
 const env={...process.env,QBE_LOCAL_POLICY:policyPath};
 const run=(target=origin)=>exec(process.execPath,['scripts/discover-site.mjs',target,'--competitive-json'],{env,timeout:60000});
 try {
  const result=await run();
  const report=JSON.parse(result.stdout);
  assert.equal(report.kind,'competitive-discovery-v1');
  assert.ok(report.journeys.some(j=>j.id==='QCA-JOURNEY-PURCHASE'));
  assert.ok(report.journeys.every(j=>j.executionAuthorized===false));
  assert.equal(report.platform.platform,'WooCommerce');
  assert.equal(report.graph.nodes.filter(n=>n.observed).length,1);
  assert.ok(report.graph.edges.some(e=>e.to===origin+'/product/demo'));
  assert.ok(report.graph.edges.every(e=>new URL(e.to).origin===origin&&!new URL(e.to).search));
  assert.ok(report.plan.length>=4);
  assert.ok(report.plan.every(p=>p.executionAuthorized===false&&p.status==='missing-oracle'));
  assert.ok(hits.some(([method,url])=>method==='GET'&&url==='/'));
  assert.ok(hits.every(([method,url])=>['GET','HEAD'].includes(method)&&['/','/favicon.ico'].includes(url)));
  const db=new DatabaseSync(storePath,{readOnly:true});
  try {const row=db.prepare('SELECT count(*) AS n,sum(active) AS active,sum(requests) AS requests FROM reservations').get();assert.equal(row.n,1);assert.equal(row.active,0);assert.equal(row.requests,10);} finally {db.close();}
  const before=hits.length;
  await assert.rejects(run(),err=>err.code===1&&/QBE_RESERVATION_DENIED/.test(err.stderr));
  await assert.rejects(run('https://example.invalid'),err=>err.code===1&&/QBE_EXTERNAL_EXECUTION_BLOCKED/.test(err.stderr));
  assert.equal(hits.length,before);
 } finally {
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
  rmSync(dir,{recursive:true,force:true});
 }
});

test('bounded multi-page discovery follows catalog links only',{timeout:90000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'competitive-discovery-'));
 const hits=[];
 const server=createServer((req,res)=>{
  hits.push([req.method,req.url]);
  res.setHeader('content-type','text/html');
  if(req.url==='/product/demo'){res.end('<a href="/">Cycle</a><a href="/products/second">Second</a>');return;}
  if(req.url==='/products/second'){res.end('<a href="/products/third">Beyond limit</a><a href="/product/demo">Cycle</a>');return;}
  res.end('<!doctype html><html><head><title>Fixture</title><meta name="generator" content="WooCommerce"></head><body><input type="search"><a href="/product/demo">Product</a><a href="/cart">Cart</a><a href="/checkout">Checkout</a><a href="/product/demo?private=1">Query</a><a href="https://example.invalid/">External</a><script>fetch("/mutation",{method:"POST"}).catch(()=>{})</script></body></html>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const storePath=join(dir,'store.sqlite'),policyPath=join(dir,'policy.json');
 writeFileSync(policyPath,JSON.stringify({storePath,scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:10,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:10,bytes:1000000,active:1}}));
 const env={...process.env,QBE_LOCAL_POLICY:policyPath};
 const run=(target=origin)=>exec(process.execPath,['scripts/discover-site.mjs',target,'--competitive-json','--competitive-pages','3'],{env,timeout:60000});
 try {
  const result=await run();
  const report=JSON.parse(result.stdout);
  assert.equal(report.kind,'competitive-discovery-v1');
  assert.ok(report.journeys.some(j=>j.id==='QCA-JOURNEY-PURCHASE'));
  assert.ok(report.journeys.every(j=>j.executionAuthorized===false));
  assert.equal(report.platform.platform,'WooCommerce');
  assert.equal(report.graph.nodes.filter(n=>n.observed).length,3);
  assert.ok(report.graph.edges.some(e=>e.to===origin+'/product/demo'));
  assert.ok(report.graph.edges.every(e=>new URL(e.to).origin===origin&&!new URL(e.to).search));
  assert.equal(report.pagesAttempted,3);
  assert.ok(report.plan.length>=4);
  assert.ok(hits.some(([,url])=>url==='/product/demo'));
  assert.ok(hits.some(([,url])=>url==='/products/second'));
  assert.ok(report.plan.every(p=>p.executionAuthorized===false&&p.status==='missing-oracle'));
  assert.ok(hits.some(([method,url])=>method==='GET'&&url==='/'));
  assert.ok(hits.every(([method,url])=>['GET','HEAD'].includes(method)&&['/','/favicon.ico','/product/demo','/products/second'].includes(url)));
  const db=new DatabaseSync(storePath,{readOnly:true});
  try {const row=db.prepare('SELECT count(*) AS n,sum(active) AS active,sum(requests) AS requests FROM reservations').get();assert.equal(row.n,1);assert.equal(row.active,0);assert.equal(row.requests,10);} finally {db.close();}
  const before=hits.length;
  await assert.rejects(run(),err=>err.code===1&&/QBE_RESERVATION_DENIED/.test(err.stderr));
  await assert.rejects(run('https://example.invalid'),err=>err.code===1&&/QBE_EXTERNAL_EXECUTION_BLOCKED/.test(err.stderr));
  assert.equal(hits.length,before);
 } finally {
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
  rmSync(dir,{recursive:true,force:true});
 }
});

import {chromium} from 'playwright';
import {observeCapabilities} from '../lib/competitive-adapters.mjs';
import {detectPlatform} from '../lib/competitive-discovery.mjs';
for(const [platform,signal,html] of [
 ['Shopify','shopify-section','<cart-drawer></cart-drawer>'],
 ['WooCommerce','woocommerce','<div class="wc-block-cart"></div>'],
 ['Magento','Magento_Ui','<div class="minicart-wrapper"></div>'],
 ['PrestaShop','prestashop','<div id="_desktop_cart"></div>'],
 ['generic','unknown','<a href="/cart">Cart</a>'],
 ['generic','woocommerce prestashop','<a href="/cart">Cart</a>']
]){
 test('Chromium adapter '+platform+' '+signal,async()=>{
  const browser=await chromium.launch();
  try{
   const page=await browser.newPage();
   await page.setContent(html);
   const result=await observeCapabilities(page,detectPlatform([signal]).platform);
   assert.equal(result.adapter,platform);
   assert.deepEqual(result.capabilities,['cart']);
   assert.ok(result.selectors.cart);
  }finally{await browser.close();}
 });
}

const fullFixtures=[
 ['Shopify','shopify-section','<form action="/search"><input></form><div class="product-form"></div><cart-drawer></cart-drawer><button name="checkout"></button><a href="/account/login"></a><facet-filters-form></facet-filters-form>'],
 ['WooCommerce','woocommerce','<form class="woocommerce-product-search"><input></form><a class="woocommerce-loop-product__link"></a><div class="wc-block-cart"></div><div class="wc-block-checkout"></div><nav class="woocommerce-MyAccount-navigation"></nav><div class="woocommerce-widget-layered-nav"></div>'],
 ['Magento','Magento_Ui','<input id="search"><a class="product-item-link"></a><div class="minicart-wrapper"></div><div id="checkout"></div><div class="authorization-link"></div><div class="filter-options"></div>'],
 ['PrestaShop','prestashop','<div id="search_widget"><input></div><div class="product-miniature"></div><div id="_desktop_cart"></div><div id="checkout-payment-step"></div><div class="user-info"></div><div id="search_filters"></div>'],
 ['generic','unknown','<input type="search"><a href="/product/demo"></a><a href="/cart"></a><a href="/checkout"></a><a href="/account"></a><select name="filter"></select>']
];
for(const [platform,signal,html] of fullFixtures){
 test('all six capabilities and empty negative control: '+platform,async()=>{
  const browser=await chromium.launch();
  try{
   const page=await browser.newPage();
   await page.setContent(html);
   const detected=detectPlatform([signal]).platform;
   const result=await observeCapabilities(page,detected);
   assert.equal(result.adapter,platform);
   assert.deepEqual(result.capabilities,['search','product','cart','checkout','account','filters']);
   for(const selector of Object.values(result.selectors))assert.ok(await page.locator(selector).count()>0);
   await page.setContent('<main>No commerce controls</main>');
   const empty=await observeCapabilities(page,detected);
   assert.deepEqual(empty.capabilities,[]);
   assert.deepEqual(empty.selectors,{});
  }finally{await browser.close();}
 });
}

import {planTests} from '../lib/competitive-discovery.mjs';
test('planner is deterministic across reordered and duplicate observations',()=>{
 const a={observed:true,url:'http://127.0.0.1/product/a',capabilities:['checkout','product']};
 const b={observed:true,url:'http://127.0.0.1/product/b',capabilities:['product','cart']};
 assert.deepEqual(planTests({nodes:[a,b,a]}),planTests({nodes:[b,a]}));
});
test('planner never invents oracles or authorizes execution',()=>{
 const graph={nodes:[{observed:true,capabilities:['checkout','search']},{observed:false,capabilities:['cart']}]};
 const result=planTests(graph,{checkout:42,search:'  approved search result  '});
 assert.equal(result.length,2);
 assert.equal(result[0].expected,'approved search result');
 assert.equal(result[1].expected,null);
 assert.deepEqual(result[1].missingPrerequisites,['cart']);
 assert.ok(result.every(x=>x.executionAuthorized===false));
});
test('planner ignores unobserved and unknown capabilities',()=>{
 assert.deepEqual(planTests({nodes:[{observed:false,capabilities:['product']},{observed:true,capabilities:['unknown']}]}),[]);
 assert.throws(()=>planTests({}),/INVALID_PLAN_INPUT/);
});

import {buildJourneys} from '../lib/competitive-journeys.mjs';
import {existsSync} from 'node:fs';
test('journeys are deterministic and map only to existing runner candidates',()=>{
 const plan=['product','cart','checkout','search','filters','account'].map(id=>({id,expected:'approved fixture expectation'}));
 const journeys=buildJourneys(plan);
 assert.deepEqual(journeys,buildJourneys([...plan].reverse()));
 assert.equal(journeys.length,3);
 assert.ok(journeys.every(j=>existsSync(j.runnerCandidate)&&j.status==='review-required'&&!j.executionAuthorized));
 assert.deepEqual(journeys[1].steps.map(s=>s.capability),['product','cart','checkout']);
});
test('incomplete journey never authorizes or accepts injected runner',()=>{
 const result=buildJourneys([{id:'checkout',runnerCandidate:'evil',executionAuthorized:true}]);
 assert.equal(result[0].runnerCandidate,'tests/checkout.spec.ts');
 assert.deepEqual(result[0].missing,['product','cart']);
 assert.equal(result[0].status,'incomplete');
 assert.equal(result[0].executionAuthorized,false);
});
test('journey requires oracles and rejects duplicate steps',()=>{
 assert.equal(buildJourneys([{id:'account'}])[0].status,'missing-oracle');
 assert.throws(()=>buildJourneys([{id:'account'},{id:'account'}]),/INVALID_JOURNEY_STEP/);
 assert.deepEqual(buildJourneys([{id:'unknown'}]),[]);
});

test('browse journey executes guarded read-only observations and denies mutation journeys',{timeout:90000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'competitive-discovery-'));
 const hits=[];
 const server=createServer((req,res)=>{
  hits.push([req.method,req.url]);
  res.setHeader('content-type','text/html');
  res.end('<!doctype html><html><head><title>Fixture</title><meta name="generator" content="WooCommerce"></head><body><input type="search"><a href="/product/demo">Product</a><a href="/cart">Cart</a><a href="/checkout">Checkout</a><a href="/product/demo?private=1">Query</a><a href="https://example.invalid/">External</a><script>fetch("/mutation",{method:"POST"}).catch(()=>{})</script></body></html>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const storePath=join(dir,'store.sqlite'),policyPath=join(dir,'policy.json');
 writeFileSync(policyPath,JSON.stringify({storePath,scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:10,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:10,bytes:1000000,active:1}}));
 const env={...process.env,QBE_LOCAL_POLICY:policyPath};
 const run=(target=origin,journey='browse')=>exec(process.execPath,['scripts/discover-site.mjs',target,'--competitive-json','--execute-journey',journey],{env,timeout:60000});
 try {
  await assert.rejects(run(origin,'purchase'),err=>/QBE_JOURNEY_EXECUTION_BLOCKED/.test(err.stderr));
  await assert.rejects(run(origin,'account'),err=>/QBE_JOURNEY_EXECUTION_BLOCKED/.test(err.stderr));
  assert.equal(hits.length,0);
  const result=await run();
  const report=JSON.parse(result.stdout);
  assert.equal(report.journeyExecution.mode,'read-only-observation');
  assert.equal(report.journeyExecution.functionalAssertions,false);
  assert.deepEqual(report.journeyExecution.checks.map(x=>x.status),['observed','not-observed','observed']);
  assert.equal(report.kind,'competitive-discovery-v1');
  assert.ok(report.journeys.some(j=>j.id==='QCA-JOURNEY-PURCHASE'));
  assert.ok(report.journeys.every(j=>j.executionAuthorized===false));
  assert.equal(report.platform.platform,'WooCommerce');
  assert.equal(report.graph.nodes.filter(n=>n.observed).length,1);
  assert.ok(report.graph.edges.some(e=>e.to===origin+'/product/demo'));
  assert.ok(report.graph.edges.every(e=>new URL(e.to).origin===origin&&!new URL(e.to).search));
  assert.ok(report.plan.length>=4);
  assert.ok(report.plan.every(p=>p.executionAuthorized===false&&p.status==='missing-oracle'));
  assert.ok(hits.some(([method,url])=>method==='GET'&&url==='/'));
  assert.ok(hits.every(([method,url])=>['GET','HEAD'].includes(method)&&['/','/favicon.ico'].includes(url)));
  const db=new DatabaseSync(storePath,{readOnly:true});
  try {const row=db.prepare('SELECT count(*) AS n,sum(active) AS active,sum(requests) AS requests FROM reservations').get();assert.equal(row.n,1);assert.equal(row.active,0);assert.equal(row.requests,10);} finally {db.close();}
  const before=hits.length;
  await assert.rejects(run(),err=>err.code===1&&/QBE_RESERVATION_DENIED/.test(err.stderr));
  await assert.rejects(run('https://example.invalid'),err=>err.code===1&&/QBE_EXTERNAL_EXECUTION_BLOCKED/.test(err.stderr));
  assert.equal(hits.length,before);
 } finally {
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
  rmSync(dir,{recursive:true,force:true});
 }
});

test('functional browse uses real search and filter controls and detects wrong oracle',{timeout:90000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'browse-oracle-'));
 const hits=[];
 const server=createServer((req,res)=>{
 hits.push([req.method,req.url]);res.setHeader('content-type','text/html');
 res.end('<input type="search" oninput="document.querySelector(\'[data-qa-results]\').textContent=this.value===\'shoe\'?\'Shoe\':\'No results\'"><select name="filter" onchange="document.querySelector(\'[data-qa-results]\').textContent=this.value===\'red\'?\'Red shoe\':\'All\'"><option value="">All</option><option value="red">Red</option></select><a href="/product/demo">Product</a><div data-qa-results>Product details</div>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 try{
 for(const negative of [false,true]){
 const policyPath=join(dir,'policy.json');
 writeFileSync(policyPath,JSON.stringify({storePath:join(dir,negative?'negative.sqlite':'positive.sqlite'),scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform:'generic',selectors:{search:'input[type=search]',filters:'select[name=filter]',results:'[data-qa-results]'},checks:[{id:'search',path:'/shop',value:'shoe',expectedText:negative?'Wrong':'Shoe'},{id:'filters',path:'/shop',value:'red',expectedText:'Red shoe'},{id:'product',path:'/product/demo',expectedText:'Product details'}]}}));
 const result=await exec(process.execPath,['scripts/discover-site.mjs',origin,'--competitive-json','--execute-journey','browse'],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:60000});
 const report=JSON.parse(result.stdout);
 assert.equal(report.journeyExecution.functionalAssertions,true);
 assert.deepEqual(report.journeyExecution.functionalChecks.map(c=>c.status),[negative?'failed':'passed','passed','passed']);
 }
 assert.ok(hits.every(([method])=>method==='GET'||method==='HEAD'));
 }finally{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});rmSync(dir,{recursive:true,force:true});}
});

import {browseSelectors} from '../lib/competitive-adapters.mjs';
test('functional selector profiles and overrides are bounded',()=>{
 for(const platform of ['generic','Shopify','WooCommerce','Magento','PrestaShop']){
 const profile=browseSelectors(platform);
 assert.ok(profile.search&&profile.filters&&profile.results);
 assert.equal(browseSelectors(platform,{results:'#custom'}).results,'#custom');
 }
 assert.throws(()=>browseSelectors('unknown'),/QBE_INVALID_BROWSE_SELECTORS/);
 assert.throws(()=>browseSelectors('generic',{checkout:'#submit'}),/QBE_INVALID_BROWSE_SELECTORS/);
 assert.throws(()=>browseSelectors('generic',{search:''}),/QBE_INVALID_BROWSE_SELECTORS/);
});

for(const [platform,search,filter] of [
 ['generic','<input type="search">','<select name="filter">'],
 ['Shopify','<form action="/search"><input></form>','<facet-filters-form><select>'],
 ['WooCommerce','<form class="woocommerce-product-search"><input></form>','<div class="woocommerce-widget-layered-nav"><select>'],
 ['Magento','<input id="search">','<div class="filter-options"><select>'],
 ['PrestaShop','<div id="search_widget"><input></div>','<div id="search_filters"><select>']
]){
 test('functional guarded platform fixture '+platform,{timeout:90000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'platform-browse-'));
 const hits=[];
 const server=createServer((req,res)=>{
 hits.push([req.method,req.url]);res.setHeader('content-type','text/html');
 res.end(search+filter+'<option value="">All</option><option value="red">Red</option></select><a href="/product/demo">Product</a><div data-qa-results>Product details</div><script>document.querySelector("input").addEventListener("input",e=>document.querySelector("[data-qa-results]").textContent=e.target.value==="shoe"?"Shoe":"No results");document.querySelector("select").addEventListener("change",e=>document.querySelector("[data-qa-results]").textContent=e.target.value==="red"?"Red shoe":"All");</script>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 try{
 for(const negative of [false,true]){
 const policyPath=join(dir,'policy.json');
 writeFileSync(policyPath,JSON.stringify({storePath:join(dir,negative?'negative.sqlite':'positive.sqlite'),scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform,checks:[{id:'search',path:'/shop',value:'shoe',expectedText:negative?'Wrong':'Shoe'},{id:'filters',path:'/shop',value:'red',expectedText:negative?'Wrong':'Red shoe'},{id:'product',path:'/product/demo',expectedText:negative?'Wrong':'Product details'}]}}));
 const result=await exec(process.execPath,['scripts/discover-site.mjs',origin,'--competitive-json','--execute-journey','browse'],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:60000});
 const report=JSON.parse(result.stdout);
 assert.deepEqual(report.journeyExecution.functionalChecks.map(c=>c.status),Array(3).fill(negative?'failed':'passed'));
 }
 assert.ok(hits.every(([method])=>method==='GET'||method==='HEAD'));
 }finally{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});rmSync(dir,{recursive:true,force:true});}
 });
}

import {financialOracle,compareFinancial,simulateRefund} from '../lib/competitive-finance.mjs';
test('financial threshold boundaries after discount',()=>{
 for(const n of [4999,5000,5001]){const r=financialOracle({currency:'EUR',precision:2,lines:[{unitMinor:n,quantity:1}],shippingMinor:500,freeShippingThresholdMinor:5000});assert.equal(r.shippingMinor,n<5000?500:0);}
});
test('integer tax rounding, quantity, coupon and UI/API discrepancy',()=>{
 const r=financialOracle({currency:'EUR',precision:2,lines:[{unitMinor:101,quantity:3}],couponMinor:1,taxBps:2400});
 assert.equal(r.taxMinor,72);assert.equal(r.totalMinor,374);
 assert.deepEqual(compareFinancial(r,r,r),[]);
 assert.deepEqual(compareFinancial(r,{...r,totalMinor:375},r).map(x=>[x.source,x.field]),[['ui','totalMinor']]);
});
test('financial invalid amounts and simulated refund boundaries',()=>{
 assert.throws(()=>financialOracle({currency:'EUR',precision:2,lines:[{unitMinor:1.5,quantity:1}]}),/INVALID_MINOR_UNITS/);
 assert.deepEqual(simulateRefund(1000,200,800),{simulated:true,refundMinor:800,remainingMinor:0});
 assert.throws(()=>simulateRefund(1000,200,801),/REFUND_EXCEEDS_REMAINING/);
});

test('financial policy changes shipping and tax explicitly',()=>{
 const base={currency:'EUR',precision:2,lines:[{unitMinor:5000,quantity:1}],couponMinor:1,shippingMinor:500,freeShippingThresholdMinor:5000,taxBps:2000};
 assert.equal(financialOracle({...base,thresholdBasis:'before-discount'}).shippingMinor,0);
 assert.equal(financialOracle({...base,taxShipping:true}).taxMinor,1100);
 const half={currency:'EUR',precision:2,lines:[{unitMinor:5,quantity:1}],taxBps:1000};
 assert.equal(financialOracle(half).taxMinor,1);
 assert.equal(financialOracle({...half,rounding:'half-even'}).taxMinor,0);
});
test('guarded Chromium financial UI and API fixture detects injected mismatch',{timeout:30000},async()=>{
 const expected=financialOracle({currency:'EUR',precision:2,lines:[{unitMinor:4999,quantity:1}],shippingMinor:500,freeShippingThresholdMinor:5000});
 const server=createServer((req,res)=>{
 if(req.url==='/api'){res.setHeader('content-type','application/json');res.end(JSON.stringify(expected));return;}
 res.setHeader('content-type','text/html');
 res.end('<div id="financial">'+JSON.stringify({...expected,totalMinor:expected.totalMinor+1})+'</div><div id="api"></div><script>fetch("/api").then(r=>r.json()).then(v=>document.querySelector("#api").textContent=JSON.stringify(v))</script>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const dir=mkdtempSync(join(tmpdir(),'finance-reservation-'));
 const {createRequire}=await import('node:module');const require=createRequire(import.meta.url);
 const store=require('../lib/qbe-store.cjs').openStore(join(dir,'store.sqlite'));
 const {runReservedClient}=require('../lib/client-scheduler.cjs');
 const scope={tenantId:'tenant',orderId:'order',runId:'finance'};
 const request={requests:10,bytes:100000,costCents:0,freeVerified:true};const limits={requests:10,bytes:100000,active:1};
 try{
 const outcome=await runReservedClient({store,scope,token:'finance-1',request,limits,execute:async()=>{
 const browser=await chromium.launch();try{
 const context=await browser.newContext({serviceWorkers:'block'});
 const {installFixtureBrowserGuard}=await import('../lib/qbe-execution-gateway.mjs');
 await installFixtureBrowserGuard(context,origin,request,()=>store.isExecutionStopped());
 const page=await context.newPage();await page.goto(origin);
 await page.waitForFunction(()=>document.querySelector('#api').textContent.length>0);
 const ui=JSON.parse(await page.locator('#financial').innerText()),api=JSON.parse(await page.locator('#api').innerText());
 assert.deepEqual(compareFinancial(expected,api,api),[]);
 assert.deepEqual(compareFinancial(expected,ui,api).map(x=>[x.source,x.field]),[['ui','totalMinor']]);
 }finally{await browser.close();}}});
 assert.equal(outcome.status,'EXECUTED');
 const denied=await runReservedClient({store,scope,token:'finance-2',request,limits,execute:async()=>assert.fail('budget bypass')});assert.equal(denied.status,'BLOCKED');
 }finally{store.close();await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});rmSync(dir,{recursive:true,force:true});}
});

for(const mode of ['approved','missing','wrong-path','ambiguous','wrong-target']){
 test('guarded selector recovery '+mode,{timeout:90000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'selector-approval-'));const hits=[];
 const server=createServer((req,res)=>{hits.push(req.method);res.setHeader('content-type','text/html');res.end('<input id="new" type="search" aria-label="Search" oninput="document.querySelector(\'[data-qa-results]\').textContent=this.value">'+(mode==='ambiguous'?'<input id="other" type="search" aria-label="Search">':mode==='wrong-target'?'<input id="old" aria-label="Payment">':'')+'<select name="filter" onchange="document.querySelector(\'[data-qa-results]\').textContent=this.value"><option value="blue">Blue</option></select><div data-qa-results>blue</div>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port,policyPath=join(dir,'policy.json');
 const search={id:'search',path:'/products/search',value:'needle',expectedText:'needle',fingerprint:{tag:'input',type:'search',name:'Search'}};
 if(mode!=='missing')search.selectorApproval={origin,path:mode==='wrong-path'?'/products/other':search.path,id:'search',previous:'#old',candidate:'#new'};
 writeFileSync(policyPath,JSON.stringify({storePath:join(dir,'store.sqlite'),scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform:'generic',selectors:{search:'#old'},checks:[search,{id:'filters',path:'/products/filter',value:'blue',expectedText:'blue'},{id:'product',path:'/products/item',expectedText:'blue'}]}}));
 try{const r=await exec(process.execPath,['scripts/discover-site.mjs',origin,'--competitive-json','--execute-journey','browse'],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:60000});const checks=JSON.parse(r.stdout).journeyExecution.functionalChecks.filter(x=>x.id==='search');if(mode==='approved'){assert.ok(checks.some(x=>x.status==='selector-audit'&&x.approved&&x.selected==='#new'));assert.ok(checks.some(x=>x.status==='passed'));}else{assert.equal(checks.length,1);assert.equal(checks[0].status,'blocked');}assert.ok(hits.every(x=>['GET','HEAD'].includes(x)));}finally{await new Promise(r=>{server.close(r);server.closeAllConnections();});rmSync(dir,{recursive:true,force:true});}
 });
}

test('guarded browse audits actual accessibility defects',{timeout:90000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'a11y-runner-'));const hits=[];
 const server=createServer((req,res)=>{hits.push(req.method);res.setHeader('content-type','text/html');res.end('<html lang="en"><head><title>Fixture</title></head><body><main><h1>Catalog</h1><input id="search" type="search" oninput="document.querySelector(\'[data-qa-results]\').textContent=this.value"><select id="filter" name="filter"><option value="blue">Blue</option></select><div data-qa-results>blue</div></main></body></html>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port,policyPath=join(dir,'policy.json');
 writeFileSync(policyPath,JSON.stringify({storePath:join(dir,'store.sqlite'),scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform:'generic',checks:[{id:'search',path:'/products/search',value:'needle',expectedText:'needle',accessibility:{expectedFocus:['search','filter']}},{id:'filters',path:'/products/filter',value:'blue',expectedText:'blue'},{id:'product',path:'/products/item',expectedText:'blue'}]}}));
 try{const r=await exec(process.execPath,['scripts/discover-site.mjs',origin,'--competitive-json','--execute-journey','browse'],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:60000});const checks=JSON.parse(r.stdout).journeyExecution.functionalChecks;const audit=checks.find(x=>x.status==='accessibility-audit').audit;assert.ok(audit.violations.some(v=>v.id==='label'));assert.deepEqual(audit.keyboard.map(x=>x.status),['passed','passed']);assert.equal(audit.complianceCertified,false);assert.ok(checks.some(x=>x.id==='search'&&x.status==='passed'));assert.ok(hits.every(x=>['GET','HEAD'].includes(x)));}finally{await new Promise(r=>{server.close(r);server.closeAllConnections();});rmSync(dir,{recursive:true,force:true});}
});

test('reserved checkout fixture detects label and focus trap without submitting',{timeout:90000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'checkout-a11y-'));const hits=[];
 const server=createServer((req,res)=>{hits.push([req.method,req.url]);res.setHeader('content-type','text/html');res.end('<html lang="en"><head><title>Checkout</title></head><body><main><h1>Checkout</h1><form action="/order" method="post"><input id="email" type="email"><button id="submit">Order</button></form></main><script>document.querySelector("#email").addEventListener("keydown",e=>{if(e.key==="Tab")e.preventDefault()});fetch("/order",{method:"POST"}).catch(()=>{})</script></body></html>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const {createRequire}=await import('node:module');const require=createRequire(import.meta.url);const store=require('../lib/qbe-store.cjs').openStore(join(dir,'store.sqlite'));const {runReservedClient}=require('../lib/client-scheduler.cjs');const {installFixtureBrowserGuard}=await import('../lib/qbe-execution-gateway.mjs');const {auditAccessibility}=await import('../lib/competitive-accessibility.mjs');
 const request={requests:10,bytes:100000,costCents:0,freeVerified:true};
 try{const outcome=await runReservedClient({store,scope:{tenantId:'tenant',orderId:'order',runId:'a11y'},token:'checkout-a11y',request,limits:{requests:10,bytes:100000,active:1},execute:async()=>{const b=await chromium.launch();try{const c=await b.newContext({serviceWorkers:'block'});await installFixtureBrowserGuard(c,origin,request,()=>store.isExecutionStopped());const p=await c.newPage();await p.goto(origin+'/checkout');const audit=await auditAccessibility(p,{expectedFocus:['email','submit']});assert.ok(audit.violations.some(v=>v.id==='label'));assert.deepEqual(audit.keyboard.map(k=>k.status),['passed','failed']);}finally{await b.close();}}});assert.equal(outcome.status,'EXECUTED');assert.ok(hits.some(([m,u])=>m==='GET'&&u==='/checkout'));assert.ok(hits.every(([m,u])=>['GET','HEAD'].includes(m)&&u!=='/order'));}finally{store.close();await new Promise(r=>{server.close(r);server.closeAllConnections();});rmSync(dir,{recursive:true,force:true});}
});
