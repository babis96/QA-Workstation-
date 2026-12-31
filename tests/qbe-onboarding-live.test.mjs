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
 const server=http.createServer((req,res)=>{res.setHeader('content-type','text/html');res.end('<a href="/product/a">Product</a><input type="search"><button id="add">Add to cart</button><a href="/cart">Cart</a>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 const baseURL='http://127.0.0.1:'+server.address().port;
 const meta={clientId:'fixture',environment:'staging',revision:'1'};
 const storePath=path.join(dir,'store.sqlite'),policyPath=path.join(dir,'policy.json');
 try{
 fs.writeFileSync(path.join(dir,'sites.json'),JSON.stringify({sites:[{baseURL,checkoutScope:{...meta,journeys:[{id:'journey',required:true,sku:'fixture',variant:'default',subtotal:'99',currency:'EUR',approvedOn:'2026-01-01',quantity:1,path:'/',selectors:Object.fromEntries(SELECTORS.map(k=>[k,'#fixture']))}]}}]}));
 fs.writeFileSync(path.join(dir,'pilot.json'),JSON.stringify({...meta,agreedJourneys:['journey'],consent:{customerConsented:true,privateStaging:true}}));
 fs.writeFileSync(policyPath,JSON.stringify({storePath,scope,targetOrigin:baseURL,request:{requests:30,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:60,bytes:2000000,active:1}}),{mode:0o600});
 await promisify(execFile)(process.execPath,['scripts/qbe-onboard-fixture.mjs',dir],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:100000});
 const s=openStore(storePath);
 try{const r=s.getOnboardingResult(scope);assert.equal(r.preflightPassed,true);assert.equal(r.discoveryPassed,true);assert.equal(r.executionAuthorized,false);assert.equal(s.getOnboardingResult({...scope,tenantId:'other'}),null);}finally{s.close();}
 }finally{await new Promise(r=>server.close(r));fs.rmSync(dir,{recursive:true,force:true});}
});
