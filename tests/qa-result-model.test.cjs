const test=require('node:test');
const assert=require('node:assert/strict');
const {buildResultModel,assertResultModel,assertResultView,hash}=require('../lib/qa-result-model.cjs');
const {fixtureResultModel}=require('../lib/fixture-result-model.cjs');
const {legacyResultModel}=require('../lib/legacy-result-model.cjs');
const scopeDigest='a'.repeat(64);
const browser={caseId:'cart',attempt:1,profile:'chromium',source:'browser'};
const api={...browser,source:'api'};
const manual={...browser,source:'manual'};
test('common results preserve missing attempts and separate findings from execution',()=>{
 const input={scopeDigest,plan:[browser,api,manual],observations:[
  {...browser,status:'failed',reason:'BUSINESS_FIELD_MISMATCH'},{...api,status:'passed'}],
  findings:[{id:'b'.repeat(64),origin:'manual',decision:'confirmed',target:browser}]};
 const model=buildResultModel(input);
 assert.equal(assertResultModel(model),true);
 assert.deepEqual(model.counts,{total:3,passed:1,failed:1,flaky:0,skipped:0,blocked:0,untested:1});
 assert.equal(model.findings.length,1);
 assert.equal(buildResultModel({...input,plan:[...input.plan].reverse(),
  observations:[...input.observations].reverse()}).digest,model.digest);
 assert.equal(assertResultView(model,[{status:'unexpected',resultRefs:[browser]}]),true);
 assert.throws(()=>assertResultView(model,[{status:'expected',resultRefs:[browser]}]),/INVALID/);
 assert.throws(()=>assertResultView(model,[{status:'unexpected',resultRefs:[browser,browser]}]),/INVALID/);
 const forged=structuredClone(model);forged.counts.passed++;
 assert.throws(()=>assertResultModel(forged),/INVALID/);
});
test('common results reject duplicate unknown and invalid evidence identities',()=>{
 for(const input of [
  {plan:[browser,browser]},
  {plan:[browser],observations:[{...api,status:'passed'}]},
  {plan:[browser],observations:[{...browser,status:'passed'},{...browser,status:'failed'}]},
  {plan:[browser],observations:[{...browser,status:'untested',reason:'NOT_RUN'}]},
  {plan:[browser],findings:[{id:'b'.repeat(64),origin:'api',decision:'confirmed',target:api}]},
  {plan:[browser],findings:[{id:'b'.repeat(64),origin:'ui',decision:'confirmed',target:null}]}
 ])assert.throws(()=>buildResultModel({scopeDigest,...input}),/INVALID/);
});
test('fixture plans retain absent browsers and independently recorded API outcomes',()=>{
 const viewport={width:1280,height:720};
 const input={scopeRevision:scopeDigest,plannedCases:['cart','checkout'],businessCases:['cart'],viewports:[viewport],
  results:[{id:'cart',engine:'chromium',viewport,identity:'chromium:cart',status:'unexpected',
   reason:'BUSINESS_FIELD_MISMATCH',visibleCount:1,apiStatus:'failed',
   findings:[{fingerprint:'c'.repeat(64),source:'api',confirmed:true}]}]};
 const model=fixtureResultModel(input);
 assert.equal(model.counts.total,9);assert.equal(model.counts.failed,1);assert.equal(model.counts.passed,1);
 assert.equal(model.counts.untested,7);assert.equal(model.findings[0].origin,'api');
 assert.throws(()=>fixtureResultModel({...input,results:[...input.results,...input.results]}),/INVALID/);
 assert.throws(()=>fixtureResultModel({...input,results:[{...input.results[0],identity:'firefox:cart'}]}),/INVALID/);
});
test('legacy retries and manual findings keep their actual scope',()=>{
 const rows=[
  {name:'first',project:'chromium',references:['first'],attempts:[{status:'failed',error:'Error: CART-SUBTOTAL\nReceived: "23.98"'}]},
  {name:'retry',project:'chromium',references:['retry'],attempts:[{status:'failed'},{status:'passed'}]},
  {name:'absent',project:'firefox',references:['absent'],attempts:[]}
 ];
 const model=legacyResultModel(scopeDigest,rows,[
  {source:'first',decision:'confirmed'},{source:'retry',decision:'needs-retest'},{decision:'not-a-bug'}]);
 assert.equal(model.counts.total,4);assert.equal(model.counts.failed,2);
 assert.equal(model.counts.passed,1);assert.equal(model.counts.untested,1);
 assert.equal(model.findings.filter(f=>f.target!==null).length,1);
 assert.ok(model.entries.some(r=>r.reason==='REPORTED_CART_SUBTOTAL'));
 assert.ok(model.entries.some(r=>r.reason==='UNCLASSIFIED_TEST_FAILURE'));
 const {classifyLegacyFailure}=require('../lib/legacy-failure-cause.cjs');
 for(const code of ['CART-TAX','CART-STOCK','CART-QUANTITY','CART-CURRENCY','CHECKOUT-ENTRY','SELECTOR-VISIBILITY'])
  assert.equal(classifyLegacyFailure(code+'\nReceived: value').reason,'REPORTED_'+code.replace(/-/g,'_'));
 for(const error of ['strict mode violation: selector visible','unexpected CART-SUBTOTAL','CART-UNKNOWN',''])
  assert.equal(classifyLegacyFailure(error).code,null);
 assert.equal(assertResultModel(model),true);
});

test('API-only failures preserve a successful browser observation',()=>{
 const input={scopeRevision:scopeDigest,plannedCases:['cart'],businessCases:['cart'],viewports:[{width:1280,height:720}],
  results:[{id:'cart',engine:'chromium',viewport:{width:1280,height:720},identity:'chromium:cart',
   status:'unexpected',visibleCount:1,apiStatus:'failed',findings:[{fingerprint:'c'.repeat(64),source:'api',confirmed:true}]}]};
 const model=fixtureResultModel(input);
 assert.equal(model.entries.find(r=>r.source==='browser'&&r.profile==='chromium').status,'passed');
 assert.equal(model.entries.find(r=>r.source==='api'&&r.profile==='chromium').status,'failed');
 const coverage=model.entries.filter(r=>r.source==='browser').map(r=>({resultRefs:[r],status:r.profile==='chromium'?'unexpected':'skipped'}));
 assert.equal(assertResultView(model,coverage),true);
 assert.throws(()=>assertResultView(model,coverage.map(r=>({...r,status:'expected'}))),/INVALID/);
 assert.throws(()=>fixtureResultModel({...input,results:[{...input.results[0],status:'expected'}]}),/INVALID/);
});

test('legacy view rejects altered retry summaries and preserves expected failures',()=>{
 const rows=[{name:'retry',project:'chromium',expectedStatus:'passed',attempts:[{status:'failed'},{status:'passed'}]},
  {name:'expected failure',project:'chromium',expectedStatus:'failed',attempts:[{status:'failed'}]}];
 const model=legacyResultModel(scopeDigest,rows);
 const grouped=[...new Set(model.entries.map(r=>r.caseId))].map(id=>model.entries.filter(r=>r.caseId===id).sort((a,b)=>a.attempt-b.attempt));
 const coverage=grouped.map(entries=>({resultRefs:entries,attempts:entries.length,
  status:entries.length===2?'flaky':'expected'}));
 assert.equal(assertResultView(model,coverage),true);
 assert.throws(()=>assertResultView(model,coverage.map(r=>({...r,status:'expected'}))),/INVALID/);
 assert.throws(()=>assertResultView(model,coverage.map(r=>({...r,attempts:0}))),/INVALID/);
 assert.ok(model.entries.some(r=>r.reason==='EXPECTED_FAILURE'));
});
