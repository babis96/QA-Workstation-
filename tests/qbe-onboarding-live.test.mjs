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
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
test('orchestrator persists actual fixture runner outcomes',async()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-onboard-'));
 let hits=0;
 const server=http.createServer((req,res)=>{hits++;res.setHeader('content-type','text/html');res.end('<a href="/product/a">Product</a><input type="search"><button id="add">Add to cart</button><a href="/cart">Cart</a>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 const baseURL='http://127.0.0.1:'+server.address().port;
 const meta={clientId:'fixture',environment:'staging',revision:'1'};
 const storePath=path.join(dir,'store.sqlite'),policyPath=path.join(dir,'policy.json');
 try{
 fs.writeFileSync(path.join(dir,'sites.json'),JSON.stringify({sites:[{baseURL,checkoutScope:{...meta,journeys:[{id:'journey',required:true,sku:'fixture',variant:'default',subtotal:'99',currency:'EUR',approvedOn:'2026-01-01',quantity:1,businessRules:{taxRule:'included',shippingRule:'none',couponRule:'none',safeStop:'before payment',testAccountRequired:false,financialRules:{currency:'EUR',unitCents:9900,maxQuantity:1,shippingCents:350,freeShippingThresholdCents:10000,vatPercent:22,shippingBasis:'after-discount',taxMode:'exclusive-shipping-untaxed',discountPercents:[0,10]}},path:'/',selectors:Object.fromEntries(SELECTORS.map(k=>[k,'#fixture']))}]}}]}));
 fs.writeFileSync(path.join(dir,'pilot.json'),JSON.stringify({...meta,agreedJourneys:['journey'],consent:{customerConsented:true,privateStaging:true}}));
 fs.writeFileSync(policyPath,JSON.stringify({storePath,scope,request:{requests:30,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:60,bytes:2000000,active:1}}));
 const intakePath=path.join(dir,'intake.json');
 fs.writeFileSync(intakePath,'{}');
 const invoke=()=>promisify(execFile)(process.execPath,['scripts/qbe-onboard-fixture.mjs',dir,intakePath],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:100000});
 const blocked=JSON.parse((await invoke()).stdout);
 assert.equal(blocked.state,'operator_review_required');assert.equal(blocked.intake.state,'needs_intake');
 const nextScope={...scope,runId:'completed-intake'};
 const policy=JSON.parse(fs.readFileSync(policyPath,'utf8'));fs.writeFileSync(policyPath,JSON.stringify({...policy,scope:nextScope}));assert.equal(hits,0);
 fs.writeFileSync(intakePath,JSON.stringify({stagingUrl:baseURL,allowedOrigins:[baseURL],authorizationReference:'fixture',authorizationExpiry:'2027-01-01',sku:'fixture',variant:'default',quantity:1,expectedSubtotal:'99',currency:'EUR',taxRule:'included',shippingRule:'none',couponRule:'none',safeStop:'before payment',testAccountRequired:false}));
 const valid=JSON.parse(fs.readFileSync(intakePath,'utf8'));
 fs.writeFileSync(intakePath,JSON.stringify({...valid,quantity:2}));
 await assert.rejects(invoke(),/QBE_INTAKE_SCOPE_MISMATCH/);assert.equal(hits,0);
 fs.writeFileSync(intakePath,JSON.stringify({...valid,taxRule:'excluded'}));
 await assert.rejects(invoke(),/QBE_INTAKE_RULE_MISMATCH/);assert.equal(hits,0);
 fs.writeFileSync(intakePath,JSON.stringify(valid));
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
 try{const r=s.getOnboardingResult(nextScope);assert.equal(r.intake.state,'operator_review_required');assert.match(r.intakeScopeDigest,/^[a-f0-9]{64}$/);assert.equal(r.preflightPassed,true);assert.equal(r.discoveryPassed,true);assert.equal(r.executionAuthorized,false);assert.equal(r.financialPlan.cases.length,2);assert.deepEqual(r.financialPlan.cases[0].expected,{shipping:350,vat:2178,total:12428});assert.equal(s.getOnboardingResult({...scope,tenantId:'other'}),null);}finally{s.close();}
 const verification=openStore(storePath);let digest;try{digest=verification.getOnboardingResult(nextScope).intakeScopeDigest;}finally{verification.close();}
 fs.writeFileSync(testScopePath,JSON.stringify({target:baseURL+'/',intakeScopeDigest:digest}));
 const sitesPath=path.join(dir,'sites.json');const altered=JSON.parse(fs.readFileSync(sitesPath,'utf8'));altered.sites[0].checkoutScope.journeys[0].businessRules.financialRules.shippingCents=351;fs.writeFileSync(sitesPath,JSON.stringify(altered));
 await assert.rejects(execute(),/marketplace_scope_digest_mismatch/);assert.equal(hits,before);
 }finally{await new Promise(r=>server.close(r));fs.rmSync(dir,{recursive:true,force:true});}
});
