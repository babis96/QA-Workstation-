import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {createRequire} from 'node:module';
import {spawn} from 'node:child_process';
import {buildRuleQuestionnaire,extractRuleCandidates,projectRuleProfile} from '../lib/product-business-rules.mjs';
import {classifyControl,observeDiscovery,calibrateDiscovery} from '../lib/product-discovery-intelligence.mjs';
import {analyzeLocalFindings} from '../lib/product-report-analysis.mjs';
import {draftOnboarding} from '../lib/competitive-onboarding.mjs';
import {reviewLocalProduct} from '../lib/product-local-workflows.mjs';
const require=createRequire(import.meta.url);
const {openStore}=require('../lib/qbe-store.cjs');
const {openTenantQueue}=require('../lib/qbe-tenant-queue.cjs');
const scope={tenantId:'tenant-a',orderId:'order-a'};
const sha='a'.repeat(64),sha2='b'.repeat(64);
const source={url:'https://example.test/rules',observedAt:'2026-12-29T10:00:00Z',sha256:sha};
const answers={currency:'EUR',precision:2,rounding:'half-up',taxMode:'exclusive',taxBps:2200,
 taxShipping:true,shippingEnabled:true,shippingMinor:499,freeShippingThresholdMinor:5000,
 thresholdBasis:'after-discount',couponsEnabled:true,couponOrder:'before-tax'};
const snap=()=>({url:'http://127.0.0.1:8000/products',sourceSha256:sha,nodes:[
 {id:'buy',role:'button',name:'Αγορά τώρα',productId:'sku-1',variantId:'red',value:'secret'},
 {id:'cart',role:'button',name:'aggiungi al carrello'}],
 edges:[{from:'buy',to:'cart',kind:'offers'}]});
const finding=(over={})=>({...scope,rule:'incorrect-total',target:'sku-1',browser:'chromium',
 runId:'run-1',evidenceSha256:sha,severity:'high',result:'observed',...over});
const limits={requests:100,bytes:1000,active:2,perTenant:1};
const job=(tenantId='tenant-a',jobId='job-1')=>({tenantId,orderId:'order-a',jobId});
const req={digest:sha,requests:1,bytes:2,costCents:0,freeVerified:true,maxAttempts:2,due:0};
function fixture(fn){
 const dir=mkdtempSync(join(tmpdir(),'qa-queue-')),file=join(dir,'store.sqlite');
 const store=openStore(file),queue=openTenantQueue(store,file,limits);
 try{return fn({dir,file,store,queue});}finally{queue.close();store.close();rmSync(dir,{recursive:true,force:true});}
}
test('rule questionnaire projects a complete reviewed draft',()=>{
 const q=buildRuleQuestionnaire(scope,[],answers),p=projectRuleProfile(q,1);
 assert.equal(p.checkoutScope.shippingMinor,499);assert.equal(p.executionAuthorized,false);
});
test('rule observations preserve conflicting provenance',()=>{
 const q=buildRuleQuestionnaire(scope,[{field:'currency',value:'EUR',source},
  {field:'currency',value:'USD',source:{...source,sha256:sha2}}]);
 assert.equal(q.questions.pricing[0].reason,'conflicting-sources');
 assert.throws(()=>projectRuleProfile(q,1),/INCOMPLETE/);
});
test('explicit answers resolve conflicting rule observations',()=>{
 const q=buildRuleQuestionnaire(scope,[{field:'currency',value:'USD',source}],answers);
 assert.equal(q.values.currency,'EUR');assert.equal(Object.keys(q.questions).length,0);
});
test('rule sources reject credentials query and invalid timestamps',()=>{
 for(const bad of [{...source,url:'https://a:b@example.test/'},{...source,url:'https://example.test/?token=x'},
  {...source,observedAt:'2026-02-31T10:00:00Z'}])
  assert.throws(()=>extractRuleCandidates(scope,[{field:'currency',value:'EUR',source:bad}]));
});
test('rule inputs reject unknown fields and cross tenant scope errors',()=>{
 assert.throws(()=>buildRuleQuestionnaire({...scope,tenantId:'../x'},[],answers));
 assert.throws(()=>buildRuleQuestionnaire(scope,[],{...answers,secret:'x'}));
});
test('disabled rule branches discard irrelevant amounts',()=>{
 const q=buildRuleQuestionnaire(scope,[],{...answers,shippingEnabled:false,couponsEnabled:false,taxMode:'none',taxBps:0});
 assert.equal(q.values.shippingMinor,undefined);assert.equal(q.values.couponOrder,undefined);
 assert.equal(projectRuleProfile(q,1).checkoutScope.taxBps,null);
});
test('contradictory tax rules remain unresolved',()=>{
 const q=buildRuleQuestionnaire(scope,[],{...answers,taxMode:'none'});
 assert.equal(q.questions.tax[0].reason,'inconsistent-with-tax-mode');
 assert.throws(()=>projectRuleProfile(q,1));
});
test('altered rule drafts cannot be projected',()=>{
 const q=buildRuleQuestionnaire(scope,[],answers);q.values.currency='USD';
 assert.throws(()=>projectRuleProfile(q,1),/CHANGED/);
});
test('multilingual controls distinguish buy now from cart',()=>{
 assert.equal(classifyControl({role:'button',name:'Αγορά τώρα'}).role,'buyNow');
 assert.equal(classifyControl({role:'button',name:'aggiungi al carrello'}).role,'addToCart');
 assert.equal(classifyControl({role:'button',name:'أضف إلى السلة',direction:'rtl'}).role,'addToCart');
});
test('unknown controls abstain and searchbox semantics remain usable',()=>{
 assert.equal(classifyControl({role:'button',name:'something else'}).role,null);
 assert.equal(classifyControl({role:'searchbox'}).role,'search');
});
test('discovery discards raw labels values and markup',()=>{
 const result=observeDiscovery(scope,snap()),json=JSON.stringify(result);
 assert.equal(result.nodes.find(n=>n.id==='buy').variantId,'red');
 assert.ok(!json.includes('secret')&&!json.includes('Αγορά τώρα'));
});
test('discovery rejects foreign links and orphan variants',()=>{
 const a=snap();a.nodes[0].href='https://other.test/';
 assert.throws(()=>observeDiscovery(scope,a),/FOREIGN/);
 const b=snap();delete b.nodes[0].productId;assert.throws(()=>observeDiscovery(scope,b),/PRODUCT/);
});
test('discovery rejects dangling edges and duplicate nodes',()=>{
 const a=snap();a.edges[0].to='missing';assert.throws(()=>observeDiscovery(scope,a));
 const b=snap();b.nodes.push(b.nodes[0]);assert.throws(()=>observeDiscovery(scope,b));
});
test('discovery deduplicates edges without inventing products',()=>{
 const a=snap();a.edges.push(a.edges[0]);assert.equal(observeDiscovery(scope,a).edges.length,1);
 assert.equal(observeDiscovery(scope,a).nodes.find(n=>n.id==='cart').productId,null);
});
test('calibration separates precision and abstention',()=>{
 const c=calibrateDiscovery([{caseId:'a',family:'f',predicted:'search',actual:'search'},
  {caseId:'b',family:'f',predicted:null,actual:'product'}],['training']);
 assert.equal(c.precision,1);assert.equal(c.abstentionRate,0.5);assert.equal(c.certified,false);
});
test('calibration rejects training leakage and duplicate cases',()=>{
 const r={caseId:'a',family:'f',predicted:null,actual:null};
 assert.throws(()=>calibrateDiscovery([r],['f']));assert.throws(()=>calibrateDiscovery([r,r]));
});
test('onboarding integrates local drafts without authorization',()=>{
 const r=draftOnboarding({...scope,url:'http://127.0.0.1:8000/products',
  businessRuleDraft:{answers},discoverySnapshot:snap()},scope);
 assert.equal(r.ruleQuestionnaire.values.currency,'EUR');assert.equal(r.discoveryObservation.nodes.length,2);
 assert.equal(r.executionAuthorized,false);
});
test('onboarding rejects external discovery and malformed drafts',()=>{
 assert.throws(()=>draftOnboarding({...scope,url:'https://example.test/',discoverySnapshot:snap()},scope),/FIXTURE/);
 assert.throws(()=>draftOnboarding({...scope,url:'http://localhost/',businessRuleDraft:null},scope));
});
test('report groups repeated evidence without inventing revenue',()=>{
 const r=analyzeLocalFindings(scope,[finding(),finding({runId:'run-2',evidenceSha256:sha2, browser:'firefox'})]);
 assert.equal(r.findings.length,1);assert.equal(r.findings[0].confidence,'repeated');
 assert.match(r.findings[0].businessImpact,/not been measured/);assert.equal(r.certified,false);
});
test('report does not count reused evidence as independent',()=>{
 const r=analyzeLocalFindings(scope,[finding(),finding({runId:'run-2'})]);
 assert.equal(r.findings[0].confidence,'single');
});
test('report retains contradictions and separates severity',()=>{
 const r=analyzeLocalFindings(scope,[finding(),finding({runId:'run-2',result:'not-reproduced'})],{locale:'el'});
 assert.equal(r.findings[0].confidence,'mixed');assert.equal(r.findings[0].severity,'high');
 assert.equal(r.findings[0].ownerLabel,'Ολοκλήρωση αγοράς');
});
test('report rejects foreign scope and conflicting evidence identities',()=>{
 assert.throws(()=>analyzeLocalFindings(scope,[finding({tenantId:'other'})]));
 assert.throws(()=>analyzeLocalFindings(scope,[finding(),finding({evidenceSha256:sha2})]));
});
test('local review keeps blocked coverage separate from passes',()=>{
 const r=reviewLocalProduct(scope,{findings:[],requirements:[{id:'q',project:'p'}],
  coverage:[{id:'q',project:'p',status:'blocked'}]});
 assert.equal(r.coverage.counts.passed,0);assert.equal(r.executionAuthorized,false);
});
test('tenant limits share the existing reservation ledger',()=>fixture(({queue,store})=>{
 assert.equal(queue.enqueue(job(),req),true);assert.equal(queue.enqueue(job('tenant-a','job-2'),req),true);
 queue.enqueue(job('tenant-b'),req);
 const a=queue.claim(job(),1);assert.ok(a);assert.equal(queue.claim(job('tenant-a','job-2'),1),null);
 const b=queue.claim(job('tenant-b'),1);assert.ok(b);
 assert.equal(store.reserve({tenantId:'tenant-c',orderId:'o',runId:'r'},'token',{requests:1,bytes:1,costCents:0,freeVerified:true},limits),false);
 assert.equal(queue.finish(job(),a.token,'success'),'done');assert.ok(queue.claim(job('tenant-a','job-2'),1));
 queue.finish(job('tenant-b'),b.token,'success');
}));
test('queue rejects paid or unverified requests and collisions',()=>fixture(({queue})=>{
 assert.throws(()=>queue.enqueue(job(),{...req,costCents:1}));
 assert.throws(()=>queue.enqueue(job(),{...req,freeVerified:false}));
 queue.enqueue(job(),req);assert.equal(queue.enqueue(job(),req),false);
 assert.throws(()=>queue.enqueue(job(),{...req,digest:sha2}),/COLLISION/);
}));
test('queue retries only explicit safe failures within attempts',()=>fixture(({queue})=>{
 queue.enqueue(job(),req);const a=queue.claim(job(),1);
 assert.equal(queue.finish(job(),a.token,'retryable',{safeToRetry:true,now:10}),'retry');
 assert.equal(queue.claim(job(),100),null);const b=queue.claim(job(),1010);assert.equal(b.attempt,2);
 assert.equal(queue.finish(job(),b.token,'retryable',{safeToRetry:true,now:1010}),'uncertain');
 assert.equal(queue.claim(job(),99999),null);
}));
test('queue refuses stale tokens and never retries uncertain work',()=>fixture(({queue})=>{
 queue.enqueue(job(),req);const a=queue.claim(job(),1);
 assert.throws(()=>queue.finish(job(),'wrong','success'),/LEASE/);
 assert.equal(queue.finish(job(),a.token,'uncertain'),'uncertain');assert.equal(queue.claim(job(),99999),null);
}));
test('stop generation blocks claims and completion after stop',()=>fixture(({queue,store})=>{
 queue.enqueue(job(),req);const a=queue.claim(job(),1);store.setExecutionStop(true);
 assert.equal(queue.claim(job(),1),null);assert.equal(queue.finish(job(),a.token,'success'),'uncertain');
}));
test('orphan reconciliation requires confirmed stopped operator',()=>fixture(({queue})=>{
 queue.enqueue(job(),req);queue.claim(job(),1);
 assert.throws(()=>queue.reconcile(job(),{actor:'operator',reason:'worker stopped',confirmedStopped:false}));
 assert.equal(queue.reconcile(job(),{actor:'operator',reason:'worker confirmed stopped',confirmedStopped:true}),true);
 assert.equal(queue.get(job()).state,'uncertain');
}));
test('queue enforces aggregate byte and request budgets across attempts',()=>fixture(({queue})=>{
 queue.enqueue(job(),{...req,bytes:1000});const a=queue.claim(job(),1);assert.ok(a);
 queue.finish(job(),a.token,'success');queue.enqueue(job('tenant-b'),req);
 assert.equal(queue.claim(job('tenant-b'),1),null);
}));
test('queue claims are atomic across processes',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'qa-queue-mp-')),file=join(dir,'store.sqlite');
 const store=openStore(file),queue=openTenantQueue(store,file,limits);
 try{
  queue.enqueue(job(),req);
  const code="const {openStore}=require('./lib/qbe-store.cjs');const {openTenantQueue}=require('./lib/qbe-tenant-queue.cjs');const f=process.argv[1];const s=openStore(f),q=openTenantQueue(s,f,{requests:100,bytes:1000,active:2,perTenant:1});console.log(JSON.stringify(!!q.claim({tenantId:'tenant-a',orderId:'order-a',jobId:'job-1'},1)));q.close();s.close();";
  const results=await Promise.all(Array.from({length:5},()=>new Promise((resolve,reject)=>{
   const p=spawn(process.execPath,['-e',code,file],{cwd:resolveRoot()});let out='',err='';
   p.stdout.on('data',x=>out+=x);p.stderr.on('data',x=>err+=x);
   p.on('error',reject);p.on('close',c=>c?reject(Error(err)):resolve(JSON.parse(out.trim())));
  })));
  assert.equal(results.filter(Boolean).length,1);
 }finally{queue.close();store.close();rmSync(dir,{recursive:true,force:true});}
});
function resolveRoot(){return resolve('.');}
test('queued fixture planning binds scope without running a browser',async()=>{
 const {enqueueFixturePlan,collectQueuedFixturePlan}=await import('../lib/qbe-queued-fixture-plan.mjs');
 const dir=mkdtempSync(join(tmpdir(),'qa-queued-plan-')),file=join(dir,'store.sqlite');
 const store=openStore(file),queue=openTenantQueue(store,file,limits);
 try{
  const prepared=enqueueFixturePlan(queue,job(),{target:'http://127.0.0.1:8000/'});
  assert.equal(prepared.executionAuthorized,false);
  const result=await collectQueuedFixturePlan(queue,job(),prepared);
  assert.equal(result.state,'done');assert.equal(result.plan.liveAuthorized,false);
  assert.throws(()=>enqueueFixturePlan(queue,job('tenant-b'),{target:'https://example.test/'}));
 }finally{queue.close();store.close();rmSync(dir,{recursive:true,force:true});}
});
test('queued fixture planning rejects changed bindings',async()=>{
 const {enqueueFixturePlan,collectQueuedFixturePlan}=await import('../lib/qbe-queued-fixture-plan.mjs');
 const dir=mkdtempSync(join(tmpdir(),'qa-queued-plan-')),file=join(dir,'store.sqlite');
 const store=openStore(file),queue=openTenantQueue(store,file,limits);
 try{
  const prepared=enqueueFixturePlan(queue,job(),{target:'http://127.0.0.1:8000/'});
  await assert.rejects(collectQueuedFixturePlan(queue,job(),{...prepared,digest:sha2}),/BINDING/);
  assert.equal(queue.get(job()).state,'uncertain');
 }finally{queue.close();store.close();rmSync(dir,{recursive:true,force:true});}
});
