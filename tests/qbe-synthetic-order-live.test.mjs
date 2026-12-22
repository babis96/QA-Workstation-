import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createRequire} from 'node:module';
import {SELECTORS} from '../scripts/preflight.mjs';
import delivery from '../lib/qbe-delivery.cjs';
import {computeFixtureInvoice,computeCheckoutTotal,generateShippingBoundaryCases} from '../lib/onboarding/pricing-rules.mjs';
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
const cases=[
 [4999,1,0,0,5399],[5000,1,0,0,5000],[5001,1,0,0,5001],
 [3000,2,20,24,6352],[9900,1,0,0,9900],[1000,2,0,0,2400],
 [2500,2,0,0,5000],[1000,5,0,0,5000],[1000,6,0,0,6000],
 [1000,1,10,0,1300],[1000,1,100,0,400],[1000,1,0,20,1600],
 [5000,1,10,0,4900],[6000,1,10,0,5400],[10000,1,50,0,5000],
 [10000,1,50,20,6000],[100,1,0,24,524],[101,1,0,24,525],
 [2000,3,25,20,5800],[10000,2,0,24,24800]
];
for(const [index,[unitCents,quantity,discountPercent,vatPercent,expectedTotal]] of cases.entries())
test('marketplace synthetic order '+(index+1)+' from intake through approved PDF',{timeout:240000},async(t)=>{
 const started=performance.now();let simulatedOperatorActions=0;
 const subtotal=(unitCents*quantity/100).toFixed(2);
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-onboard-'));
 let hits=0;
 const server=http.createServer((req,res)=>{hits++;if(req.url==='/health'){res.setHeader('content-type','application/json');res.end('{"status":"ok"}');return;}res.setHeader('content-type','text/html');res.end('<!doctype html><html lang="en"><head><title>Fixture shop</title></head><body><main><h1>Fixture shop</h1><a href="/product/a">Product</a><label for="search">Search products</label><input id="search" type="search"><button id="add">Add to cart</button><a href="/cart">Cart</a></main></body></html>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const scope={tenantId:'tenant-'+index,orderId:'order-'+index,runId:'run'};
 const baseURL='http://127.0.0.1:'+server.address().port;
 const meta={clientId:'fixture',environment:'staging',revision:'1'};
 const storePath=path.join(dir,'store.sqlite'),policyPath=path.join(dir,'policy.json');
 try{
 fs.writeFileSync(path.join(dir,'sites.json'),JSON.stringify({sites:[{baseURL,checkoutScope:{...meta,journeys:[{id:'journey',required:true,sku:'fixture-'+index,variant:'default',subtotal,currency:'EUR',approvedOn:'2026-01-01',quantity,businessRules:{taxRule:'included',shippingRule:'none',couponRule:'none',safeStop:'before payment',testAccountRequired:false},path:'/',selectors:Object.fromEntries(SELECTORS.map(k=>[k,'#fixture']))}]}}]}));
 fs.writeFileSync(path.join(dir,'pilot.json'),JSON.stringify({...meta,agreedJourneys:['journey'],consent:{customerConsented:true,privateStaging:true}}));
 fs.writeFileSync(policyPath,JSON.stringify({storePath,scope,request:{requests:30,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:60,bytes:2000000,active:1}}));
 const intakePath=path.join(dir,'intake.json');
 fs.writeFileSync(intakePath,'{}');
 const invoke=()=>promisify(execFile)(process.execPath,['scripts/qbe-onboard-fixture.mjs',dir,intakePath],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:100000});
 const blocked=JSON.parse((await invoke()).stdout);
 assert.equal(blocked.state,'operator_review_required');assert.equal(blocked.intake.state,'needs_intake');
 const nextScope={...scope,runId:'completed-intake'};
 const policy=JSON.parse(fs.readFileSync(policyPath,'utf8'));fs.writeFileSync(policyPath,JSON.stringify({...policy,scope:nextScope}));assert.equal(hits,0);
 fs.writeFileSync(intakePath,JSON.stringify({stagingUrl:baseURL,allowedOrigins:[baseURL],authorizationReference:'fixture',authorizationExpiry:new Date(Date.now()+86400000*30).toISOString().slice(0,10),sku:'fixture-'+index,variant:'default',quantity,expectedSubtotal:subtotal,currency:'EUR',taxRule:'included',shippingRule:'none',couponRule:'none',safeStop:'before payment',testAccountRequired:false}));
 const valid=JSON.parse(fs.readFileSync(intakePath,'utf8'));
 fs.writeFileSync(intakePath,JSON.stringify({...valid,quantity:quantity+1}));
 await assert.rejects(invoke(),/QBE_INTAKE_SCOPE_MISMATCH/);assert.equal(hits,0);
 fs.writeFileSync(intakePath,JSON.stringify({...valid,taxRule:'excluded'}));
 await assert.rejects(invoke(),/QBE_INTAKE_RULE_MISMATCH/);assert.equal(hits,0);
 simulatedOperatorActions++;fs.writeFileSync(intakePath,JSON.stringify(valid));
 await invoke();
 const execute=()=>promisify(execFile)(process.execPath,['scripts/qbe-execute-fixture.mjs',baseURL],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:10000});
 const before=hits;
 await assert.rejects(execute(),/marketplace_scope_required/);
 fs.writeFileSync(policyPath,JSON.stringify({...policy,scope:{...nextScope,runId:'bypass'}}));
 await assert.rejects(execute(),/marketplace_scope_required/);
 const testScopePath=path.join(dir,'execution.json');
 fs.writeFileSync(testScopePath,JSON.stringify({target:baseURL+'/',intakeScopeDigest:'0'.repeat(64)}));
 fs.writeFileSync(policyPath,JSON.stringify({...policy,scope:nextScope,testScopePath,marketplaceIntakePath:intakePath,marketplaceSitesPath:path.join(dir,'sites.json')}));
 await assert.rejects(execute(),/marketplace_scope_digest_mismatch/);
 assert.equal(hits,before);
 const s=openStore(storePath);
 try{
 const record=s.getOnboardingResult(nextScope);
 const config={target:baseURL+'/',intakeScopeDigest:record.intakeScopeDigest};
 fs.writeFileSync(testScopePath,JSON.stringify(config));
 fs.writeFileSync(policyPath,JSON.stringify({...policy,scope:nextScope,testScopePath,marketplaceIntakePath:intakePath,marketplaceSitesPath:path.join(dir,'sites.json'),request:{requests:30,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:300,bytes:10000000,active:1}}));
 const actual=JSON.parse((await promisify(execFile)(process.execPath,['scripts/qbe-execute-fixture.mjs',baseURL],{env:{...process.env,QBE_LOCAL_POLICY:policyPath,QA_PERF_MAX_P95_MS:'10000'},timeout:100000})).stdout);
 assert.equal(actual.results.length,8);assert.equal(actual.complete,true,JSON.stringify(actual));assert.equal(actual.customerCertified,false);
 const invoice=computeFixtureInvoice({unitCents,quantity,discountPercent,vatPercent});
 assert.equal(invoice.totalCents,expectedTotal);
 assert.deepEqual(generateShippingBoundaryCases().map(x=>[x.afterDiscountCents,x.expectedShippingCents,x.expectedTotalCents]),[[4999,400,5399],[5000,0,5000],[5001,0,5001]]);
 const discounted=computeFixtureInvoice({unitCents:3000,quantity:2,discountPercent:20,vatPercent:24});
 assert.equal(discounted.discountCents,1200);assert.equal(discounted.vatCents,1152);assert.equal(discounted.appliedShippingCents,400);assert.equal(discounted.totalCents,6352);
 assert.equal(computeCheckoutTotal({subtotalCents:6000,discountPercent:20,shippingBasis:'before-discount'}).totalCents,4800);
 assert.throws(()=>computeFixtureInvoice({unitCents:3000,quantity:0}),/invalid_fixture_invoice/);
 const input=path.join(dir,'results.json'),dest=path.join(dir,'delivery');
 fs.writeFileSync(input,JSON.stringify({stats:{startTime:new Date().toISOString(),expected:actual.results.length},suites:[{title:'Synthetic fixture · shards (not customer certification)',specs:actual.results.map(r=>({title:r.id+' '+(r.coverage||'fixture'),tests:[{projectName:'fixture',status:r.status==='PASS'?'expected':'unexpected',results:[{status:r.status==='PASS'?'passed':'failed'}]}]}))}]}));
 const report=publish=>promisify(execFile)(process.execPath,['scripts/client-report.mjs',input,'Synthetic fixture',dest,'--lang=en'],{env:{...process.env,QBE_LOCAL_POLICY:policyPath,QBE_PUBLISH_APPROVED:publish?'1':'0'},timeout:60000});
 await report(false);assert.equal(fs.existsSync(dest),false);await assert.rejects(report(true));
 const digest=delivery.inspectPackage(dest+'.pending');
 simulatedOperatorActions++;s.approveDelivery(nextScope,digest,'synthetic-operator');
 await report(true);assert.equal(delivery.inspectPackage(dest),digest);
 assert.equal(fs.readFileSync(path.join(dest,'report.pdf')).subarray(0,5).toString(),'%PDF-');
 assert.equal(JSON.parse(fs.readFileSync(path.join(dest,'receipt.json'),'utf8')).scopeDigest,delivery.canonicalScopeDigest(config));
 }finally{s.close();}
 const verificationStore=openStore(storePath);
 try{const r=verificationStore.getOnboardingResult(nextScope);assert.equal(r.intake.state,'operator_review_required');assert.match(r.intakeScopeDigest,/^[a-f0-9]{64}$/);assert.equal(r.preflightPassed,true);assert.equal(r.discoveryPassed,true);assert.equal(r.executionAuthorized,false);assert.equal(verificationStore.getOnboardingResult({...scope,tenantId:'other'}),null);}finally{verificationStore.close();}
 t.diagnostic(JSON.stringify({order:index+1,simulatedOperatorActions,elapsedMs:Math.round(performance.now()-started),actualHumanTimeMeasured:false,customerCertified:false}));
 }finally{await new Promise(r=>server.close(r));fs.rmSync(dir,{recursive:true,force:true});}
});
