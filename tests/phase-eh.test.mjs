import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {DatabaseSync} from 'node:sqlite';
import {findingAssessmentDigest,verifyFindingAssessment} from '../lib/finding-assessment.mjs';
import {testFindingReviewer} from './helpers/finding-review.mjs';
import {checkCommerceSandbox} from './helpers/commerce-sandbox-check.mjs';
import {checkExportPrivacy} from './helpers/export-privacy-check.mjs';
import storeModule from '../lib/qbe-store.cjs';
import {canonicalDiscoveryUrl,normalizeDiscoveryFacts,discoveryInventory} from '../lib/fixture-discovery-facts.mjs';
import {platformSamples} from '../fixtures/platform-benchmark.mjs';
import {decisions,inspectTap,runCertification,verifyCertification,sha} from '../lib/phase-eh-gates.mjs';
import {scrub,checkEvidence} from '../lib/phase-privacy.mjs';
import {binaryEvidence} from '../lib/competitive-evidence.mjs';
import {checkExportInventory,assertPublicMetadata,exportInventory} from '../lib/phase-eh-export-audit.mjs';
import {discoverPlan,normalizeLink,assessPageContext,recoveryPlan} from '../lib/phase-eh-discovery.mjs';
import {detectPlatform,planTests} from '../lib/competitive-discovery.mjs';
import {adapters,browseSelectors,bindAdapterCases} from '../lib/competitive-adapters.mjs';
import {boundaryCases,detectBusiness,benchmark,impactFor} from '../lib/phase-eh-business.mjs';
import {financialOracle,compareFinancial,simulateRefund} from '../lib/competitive-finance.mjs';
import {prepareOnboarding} from '../lib/qbe-onboarding.cjs';
import {contract} from '../lib/qbe-product-contract.cjs';
import {evaluateAction} from '../lib/onboarding/permission-guard.mjs';
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const rules={unitMinor:1200,thresholdMinor:5000,couponMinor:300,shippingMinor:499,currency:'EUR',precision:2,taxBps:2400,taxShipping:false,thresholdBasis:'after-discount',rounding:'half-up',maxQuantity:4};
const temp=t=>{const p=fs.mkdtempSync(path.join(os.tmpdir(),'qa-eh-unit-'));t.after(()=>fs.rmSync(p,{recursive:true,force:true}));return p};
const observations=(expected,actual,scenarioId='case_a')=>['ui','api','ui','api'].map((source,i)=>({captureId:'capture-'+i,source,scope,scenarioId,values:{...actual}}));
const detect=(expected,actual)=>detectBusiness({scope,scenarioId:'case_a',expected,observations:observations(expected,actual)});
test('E-01 pinned checkpoint and all 33 decision identifiers',()=>{
 const b=JSON.parse(fs.readFileSync('config/phase-eh-baseline.json','utf8'));
 assert.match(b.baseCommit,/^[a-f0-9]{40}$/);assert.match(b.patchA,/^[a-f0-9]{64}$/);assert.equal(b.releaseAuthorized,false);
 for(const f of ['scripts/phase-a.test.mjs','scripts/check-phase-b-d.integration.test.mjs','scripts/test-premium-v4.mjs'])assert.ok(fs.existsSync(f));
 assert.equal(decisions.length,33);assert.equal(new Set(decisions).size,33);
});
test('E-02 private trace and public metadata have separate boundaries',()=>{
 checkExportPrivacy();
 const raw={headers:[{name:'Authorization',value:'Bearer CANARY'}],url:'https://demo.invalid/?access_token=CANARY',password:'CANARY'};
 assert.doesNotMatch(JSON.stringify(scrub(raw)),/CANARY/);
 assert.deepEqual(assertPublicMetadata({caseId:'cart',engine:'chromium',status:'expected'}),{caseId:'cart',engine:'chromium',status:'expected'});
 assert.throws(()=>assertPublicMetadata({caseId:'cart',engine:'chromium',status:'expected',password:'CANARY'}));
});
test('E-03 binary evidence requires matching tenant, order and run',()=>{
 const runKey=sha('run'),site='Fixture';
 const m=binaryEvidence({scope,site,runKey,entries:[{...scope,site,runKey,id:'e',findingId:'f',kind:'trace',bytes:Buffer.from('x')}]});
 checkEvidence(m,scope,site,runKey);
 for(const key of ['tenantId','orderId','runId','site','runKey']){
  const bad=structuredClone(m);bad.items[0][key]='foreign';assert.throws(()=>checkEvidence(bad,scope,site,runKey));
 }
});
test('E-04 legacy export inventory detects changes and public schema rejects extra fields',t=>{
 const register=checkExportInventory(process.cwd());assert.ok(register.length>30);
 assert.ok(register.find(x=>x.path==='scripts/client-report.mjs').signals.approval);
 assert.ok(register.some(x=>x.disposition==='internal-review-required'&&x.findings.length));
 const dir=temp(t);fs.mkdirSync(path.join(dir,'scripts'));fs.mkdirSync(path.join(dir,'config'));
 fs.writeFileSync(path.join(dir,'scripts','a.mjs'),'writeFile()');
 fs.writeFileSync(path.join(dir,'config','phase-eh-export-register.json'),JSON.stringify(exportInventory(dir)));
 checkExportInventory(dir);fs.appendFileSync(path.join(dir,'scripts','a.mjs'),' // changed');
 assert.throws(()=>checkExportInventory(dir),/EXPORT_INVENTORY_CHANGED/);
});
test('E-05 skipped, todo, duplicate and missing mandatory gates cannot pass',t=>{
 const dir=temp(t);
 fs.writeFileSync(path.join(dir,'skip.test.mjs'),"import test from 'node:test';test.skip('E-01 missing',()=>{});");
 assert.throws(()=>runCertification({root:dir,directory:path.join(dir,'out'),files:['skip.test.mjs'],required:['E-01']}),/INCOMPLETE_TESTS/);
 const tap='ok 1 - E-01 example\n# tests 1\n# pass 1\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n';
 assert.deepEqual(inspectTap(tap,['E-01']).ids,['E-01']);
 assert.throws(()=>inspectTap(tap,['E-02']),/MISSING/);
 assert.throws(()=>inspectTap(tap.replace('ok 1','ok 1 - E-01 duplicate\nok 2'),['E-01']),/MISSING/);
});
test('E-06 independent receipt verification detects output and source tampering',t=>{
 const dir=temp(t),file=path.join(dir,'ok.test.mjs'),out=path.join(dir,'out');
 fs.writeFileSync(file,"import test from 'node:test';test('E-01 sample',()=>{});");
 runCertification({root:dir,directory:out,files:['ok.test.mjs'],required:['E-01']});
 verifyCertification(out,dir,['E-01']);fs.appendFileSync(file,'\n// changed');
 assert.throws(()=>verifyCertification(out,dir,['E-01']),/SOURCE_CHANGED/);
 fs.appendFileSync(path.join(out,'suite.tap'),'tampered');
 assert.throws(()=>verifyCertification(out,dir,['E-01']),/RECEIPT_MISMATCH/);
});
test('F-01 detect platform from observed signals and preserve ambiguity',()=>{
 assert.equal(detectPlatform(['shopify-section']).platform,'Shopify');
 assert.equal(detectPlatform(['woocommerce']).platform,'WooCommerce');
 assert.equal(detectPlatform(['Magento_Ui']).platform,'Magento');
 assert.equal(detectPlatform(['prestashop']).platform,'PrestaShop');
 assert.equal(detectPlatform(['shopify-section','woocommerce']).platform,'unknown');
 for(const sample of platformSamples){
  const found=detectPlatform([sample.body]);
  assert.equal(found.platform,sample.expected);
  if(sample.matches)assert.deepEqual([...found.matches].sort(),[...sample.matches].sort());
 }
});
test('F-02 discovery graph bounds scope and rejects external links',()=>{
 const root='http://127.0.0.1:3210/';
 assert.equal(normalizeLink('/product#details',root),root+'product');
 for(const url of ['https://example.invalid/','/x?token=secret','http://user@127.0.0.1:3210/'])assert.equal(normalizeLink(url,root),null);
 const plan=discoverPlan(root,[{url:root,links:[root+'product'],capabilities:['search']}],[]);
 assert.equal(plan.graph.nodes.length,2);assert.equal(plan.graph.nodes[1].observed,false);
 assert.equal(plan.executionAuthorized,false);
 assert.equal(normalizeLink('/category?page=2#top',root),root+'category?page=2');
 for(const url of ['/category?page=0','/category?page=2&token=x','/category?page=10000','//example.invalid/'])
  assert.equal(canonicalDiscoveryUrl(url,root),null);
 const facts=normalizeDiscoveryFacts({categories:[{url:'/category'},{url:'/category'}],
  products:[{url:'/products/a',sku:'SKU-A'},{url:'https://example.invalid/',sku:'secret'}],
  variants:[{url:'/products/a',id:'red',sku:'SKU-A-RED'},{url:'/products/a',id:'bad@id'}],
  pagination:['/category?page=2','/category?page=2','/category?token=secret']},root);
 const inventory=discoveryInventory([{facts},{facts}]);
 assert.equal(inventory.categories.length,1);assert.equal(inventory.products.length,1);
 assert.equal(inventory.variants.length,1);assert.equal(inventory.pagination.length,1);
});
test('F-03 plans derive from observed capabilities and approved oracles',()=>{
 const plan=discoverPlan('http://127.0.0.1:3210/',[{url:'http://127.0.0.1:3210/',links:[],capabilities:['product','cart']}],[],{product:'Expected SKU'});
 assert.equal(plan.cases.find(c=>c.id==='product').status,'review-required');
 assert.equal(plan.cases.find(c=>c.id==='cart').status,'missing-oracle');
 assert.ok(plan.cases.every(c=>c.executionAuthorized===false));
});
test('F-04 selector alternatives are bounded and ambiguous candidates cannot authorize actions',()=>{
 assert.equal(browseSelectors('Shopify',{search:'#search'}).search,'#search');
 assert.throws(()=>browseSelectors('Shopify',{unknown:'#x'}));
 const bound=bindAdapterCases([{id:'cart',capability:'cart'},{id:'product',capability:'product'}],{adapter:'generic',capabilities:['cart'],selectors:{cart:'a[href=/cart]'}});
 assert.equal(bound[0].status,'candidate');assert.equal(bound[1].status,'blocked');
 assert.ok(bound.every(b=>b.executionAuthorized===false));
 for(const platform of ['Shopify','WooCommerce']){
  const cases=bindAdapterCases([{id:'product',capability:'product'}],{
   adapter:platform,capabilities:['product'],selectors:adapters[platform]});
  assert.equal(cases[0].selector,adapters[platform].product);
  assert.equal(cases[0].executionAuthorized,false);
  assert.notEqual(browseSelectors(platform).search,browseSelectors('generic').search);
 }
});
test('F-05 missing prerequisites and oracles remain visible in generated plans',()=>{
 const p=planTests({nodes:[{observed:true,url:'http://127.0.0.1/',capabilities:['checkout']}]},{});
 assert.equal(p.length,1);assert.deepEqual(p[0].missingPrerequisites,['cart']);assert.equal(p[0].status,'missing-oracle');
});
test('F-06 locale and cookie handling require consent review',()=>{
 assert.equal(assessPageContext({locale:'el-GR',cookieBanner:true}).language,'el-GR');
 assert.equal(assessPageContext({locale:'bad_locale',cookieBanner:true}).language,null);
 assert.equal(assessPageContext({locale:'en',cookieBanner:true}).automaticConsent,false);
 assert.equal(assessPageContext({locale:'el-GR',cookieBanner:true}).monetary,null);
 assert.deepEqual(assessPageContext({locale:'el-GR',cookieBanner:true,currency:'EUR',precision:2}).monetary,
  {currency:'EUR',precision:2});
 assert.equal(assessPageContext({locale:'en',currency:'INVALID',precision:2}).monetary,null);
});
test('F-07 recovery excludes completed pages and bounds retry queue',{timeout:30000},async t=>{
 assert.deepEqual(recoveryPlan([{url:'a'}],[{url:'a'},{url:'b'},{url:'b'},{url:'c'}],1),['b']);
 assert.throws(()=>recoveryPlan([],[],0));
 const dir=temp(t),file=path.join(dir,'state.sqlite'),url='http://127.0.0.1:3210/',request='a'.repeat(64);
 const code="const {openStore}=require(process.argv[1]),s=openStore(process.argv[2]);"+
  "const claim=s.claimDiscoveryPage(JSON.parse(process.argv[3]),process.argv[4],process.argv[5]);"+
  "process.stdout.write(JSON.stringify(claim)+'\\n');setInterval(()=>{},1000);";
 const child=spawn(process.execPath,['-e',code,path.resolve('lib/qbe-store.cjs'),file,JSON.stringify(scope),request,url],
  {stdio:['ignore','pipe','pipe']});
 const closed=once(child,'close');let output='';
 const first=await new Promise((resolve,reject)=>{
  child.stdout.on('data',v=>{output+=v;if(output.includes('\n')){try{resolve(JSON.parse(output.trim()));}catch(e){reject(e);}}});
  child.once('error',reject);child.once('close',code=>reject(Error('worker exited '+code)));
 });
 child.kill('SIGKILL');assert.equal((await closed)[1],'SIGKILL');
 const db=new DatabaseSync(file);
 db.prepare('UPDATE fixture_discovery_pages SET lease_until=0').run();db.close();
 const store=storeModule.openStore(file);
 try{
  const resumed=store.claimDiscoveryPage(scope,request,url,{resume:true});
  assert.equal(resumed.attempts,2);assert.notEqual(resumed.token,first.token);
  const record={page:{url,links:[]},signals:['shopify-section']};
  assert.throws(()=>store.finishDiscoveryPage(scope,request,url,first.token,record),/LEASE_LOST/);
  store.finishDiscoveryPage(scope,request,url,resumed.token,record);
  assert.deepEqual(store.claimDiscoveryPage(scope,request,url,{resume:true}).record,record);
  assert.throws(()=>store.claimDiscoveryPage(scope,'b'.repeat(64),url,{resume:true}),/SCOPE_CHANGED/);
  const other=url+'other';
  for(let i=0;i<3;i++){
   const attempt=store.claimDiscoveryPage(scope,request,other,{resume:true});
   assert.equal(store.failDiscoveryPage(scope,request,other,attempt.token),true);
  }
  assert.throws(()=>store.claimDiscoveryPage(scope,request,other,{resume:true}),/ATTEMPTS_EXHAUSTED/);
  assert.throws(()=>store.claimDiscoveryPage(scope,request,'http://127.0.0.1:3210/?token=secret'),/JOURNAL_INVALID/);
  const tamper=new DatabaseSync(file);
  tamper.prepare("UPDATE fixture_discovery_pages SET payload='{}' WHERE url=?").run(url);tamper.close();
  assert.throws(()=>store.claimDiscoveryPage(scope,request,url,{resume:true}),/JOURNAL_CORRUPT/);
 }finally{store.close();}
});
test('G-01 quantities and integer minor units preserve totals',async()=>{
 const a=financialOracle({...rules,lines:[{unitMinor:1200,quantity:3}]});
 assert.equal(a.subtotalMinor,3600);assert.equal(a.taxMinor,792);assert.equal(a.totalMinor,4591);
 assert.throws(()=>financialOracle({...rules,lines:[{unitMinor:1,quantity:0}]}));
 await checkCommerceSandbox('quantity');
});
test('G-02 coupons and discount bounds are enforced',async()=>{
 const a=financialOracle({...rules,lines:[{unitMinor:1000,quantity:2}],couponMinor:300});
 assert.equal(a.discountMinor,300);assert.equal(a.subtotalMinor,2000);
 assert.throws(()=>financialOracle({...rules,lines:[{unitMinor:1,quantity:1}],couponMinor:2}),/COUPON/);
 await checkCommerceSandbox('coupons');
});
test('G-03 tax rounding and shipping tax use explicit policies',async()=>{
 const input={currency:'EUR',precision:2,lines:[{unitMinor:5,quantity:1}],taxBps:1000,shippingMinor:5,taxShipping:false};
 assert.equal(financialOracle({...input,rounding:'half-up'}).taxMinor,1);
 assert.equal(financialOracle({...input,rounding:'half-even'}).taxMinor,0);
 assert.equal(financialOracle({...input,taxShipping:true}).taxMinor,1);
 await checkCommerceSandbox('tax');
});
test('G-04 shipping boundaries cover below, at and above threshold',async()=>{
 const cases=boundaryCases({...rules,couponMinor:0});
 for(const n of [4999,5000,5001]){
  const c=cases.find(x=>x.expected.subtotalMinor===n);assert.ok(c);
  assert.equal(c.expected.shippingMinor,n<5000?499:0);
 }
 await checkCommerceSandbox('shipping');
});
test('G-05 UI and API discrepancies are attributed independently',async()=>{
 const expected=financialOracle({...rules,couponMinor:0,lines:[{unitMinor:100,quantity:1}]});
 const diff=compareFinancial(expected,{...expected,totalMinor:1},{...expected,taxMinor:0});
 assert.deepEqual(diff.map(x=>[x.field,x.source]),[['taxMinor','api'],['totalMinor','ui']]);
 await checkCommerceSandbox('sources');
});
test('G-06 stock and quantity mismatches remain distinct',async()=>{
 const d=detect({stock:5,quantity:2},{stock:0,quantity:1});
 assert.deepEqual([...new Set(d.map(x=>x.rule))].sort(),['quantity','stock']);assert.ok(d.every(x=>x.confirmed));
 await checkCommerceSandbox('stock');
});
test('G-07 duplicate orders and refund limits are detected without real payments',async()=>{
 assert.equal(detect({orderCount:1},{orderCount:2})[0].rule,'duplicate-order');
 assert.equal(simulateRefund(9900,300,100).remainingMinor,9500);
 assert.throws(()=>simulateRefund(100,50,51),/REFUND/);
 await checkCommerceSandbox('orders');
});
test('G-08 replay requires distinct captures and matching scope',async()=>{
 const input={scope,scenarioId:'case_a',expected:{totalMinor:2400},observations:observations({}, {totalMinor:2398})};
 assert.ok(detectBusiness(input).every(x=>x.confirmed));
 assert.equal(detectBusiness({...input,observations:input.observations.slice(0,1)})[0].confirmed,false);
 assert.throws(()=>detectBusiness({...input,observations:[input.observations[0],input.observations[0]]}));
 assert.throws(()=>detectBusiness({...input,observations:[{...input.observations[0],scope:{...scope,tenantId:'other'}}]}));
 await checkCommerceSandbox('replay');
});
test('G-09 seeded benchmark measures recall and precision with healthy controls',async()=>{
 const fields=['currency','precision','subtotalMinor','discountMinor','shippingMinor','taxMinor','totalMinor','stock','orderCount','quantity'];
 const cases=[];
 for(const field of fields)for(let i=1;i<=10;i++){
  const good=field==='currency'?'EUR':i,bad=field==='currency'?'USD':i+1;
  cases.push({input:{scope,scenarioId:'case_a',expected:{[field]:good},observations:observations({}, {[field]:bad})},truth:[field]});
  cases.push({input:{scope,scenarioId:'case_a',expected:{[field]:good},observations:observations({}, {[field]:good})},truth:[]});
 }
 const result=benchmark(cases);assert.equal(result.tp,100);assert.equal(result.tn,100);
 assert.ok(result.recall>=.90&&result.precision>=.95);
 await checkCommerceSandbox('benchmark');
});
test('G-10 impact avoids claiming a charge or severity without evidence',t=>{
 assert.equal(impactFor('total').chargedAmountVerified,false);assert.equal(impactFor('total').severity,'unassessed');
 assert.equal(impactFor('unknown').description,'requires review');
 const dir=temp(t),reviewer=testFindingReviewer(path.join(dir,'trust.json'),scope.tenantId);
 try{
  const finding=detect({totalMinor:2400},{totalMinor:2398})[0],scopeRevision='b'.repeat(64),findingId='d'.repeat(64);
  const input={scope,scopeRevision,findingId,finding,captureSha256:'c'.repeat(64)};
  const evidenceSha256=findingAssessmentDigest(input);
  assert.notEqual(findingAssessmentDigest({...input,captureSha256:'e'.repeat(64)}),evidenceSha256);
  assert.throws(()=>findingAssessmentDigest({...input,finding:{...finding,confirmed:false}}),/EVIDENCE_INVALID/);
  const expected={scope,scopeRevision,findingId,evidenceSha256},now=Date.now();
  const payload={...expected,reviewerId:'reviewer_a',decision:'approved',severity:'high',confidence:'high',
   impact:{en:'Displayed total differs from the approved expectation.',el:'Το εμφανιζόμενο σύνολο διαφέρει από το εγκεκριμένο.'},
   issuedAt:now-1000,expiresAt:now+60000};
  const signed=reviewer.sign(payload);
  assert.equal(verifyFindingAssessment(signed,expected,{now}).severity,'high');
  assert.equal(verifyFindingAssessment(reviewer.sign({...payload,decision:'rejected'}),expected,{now}),null);
  assert.throws(()=>verifyFindingAssessment({...signed,payload:{...payload,severity:'critical'}},expected,{now}),/SIGNATURE_INVALID/);
  assert.throws(()=>verifyFindingAssessment(signed,{...expected,evidenceSha256:'e'.repeat(64)},{now}),/SCOPE_INVALID/);
  assert.throws(()=>verifyFindingAssessment(signed,expected,{now:now+60001}),/SCOPE_INVALID/);
  assert.throws(()=>verifyFindingAssessment(reviewer.sign({...payload,reviewerId:'other'}),expected,{now}),/UNTRUSTED/);
 }finally{reviewer.restore();}
});
test('H-01 onboarding validates scope and keeps live execution disabled',()=>{
 const r=prepareOnboarding({scope:contract.limits,authorityVerified:true,preflightPassed:true,selectorsVerified:true,businessRulesVerified:true});
 assert.equal(r.executionAuthorized,false);assert.equal(r.liveAuthorized,false);
 assert.ok(prepareOnboarding({scope:{}}).exceptions.length>0);
});
test('H-02 permissions expire and deny other tenants and write actions',()=>{
 const p={status:'ACTIVE',expiresAt:new Date(Date.now()+60000).toISOString(),allowedOrigins:['http://127.0.0.1:3210'],scope};
 const a={url:'http://127.0.0.1:3210/',scope};
 assert.equal(evaluateAction(p,a).allowed,true);
 assert.equal(evaluateAction(p,{...a,scope:{...scope,tenantId:'other'}}).reason,'SCOPE_MISMATCH');
 assert.equal(evaluateAction(p,{...a,method:'POST'}).reason,'WRITE_METHOD_BLOCKED');
 assert.equal(evaluateAction({...p,expiresAt:'2000-01-01'},a).reason,'PERMISSION_EXPIRED');
});
