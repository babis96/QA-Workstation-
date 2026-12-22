import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createRequire} from 'node:module';
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
test('revision change rechecks previously visible selectors',async()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-verify-'));
 let html='<button id="add">Add</button>';
 const server=http.createServer((req,res)=>{res.setHeader('content-type','text/html');res.end(html);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const target='http://127.0.0.1:'+server.address().port+'/';
 const scope={tenantId:'tenant',orderId:'order',runId:'source'};
 const storePath=path.join(dir,'store.sqlite'),policyPath=path.join(dir,'policy.json');
 const s=openStore(storePath);
 try{
 s.saveOnboardingResult(scope,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,selectors:{add:{selector:'#add'},checkout:{selector:'#checkout'}},exceptions:[]});
 async function run(source,runId,revision){
 fs.writeFileSync(policyPath,JSON.stringify({storePath,scope:{...scope,runId},request:{requests:10,bytes:100000,costCents:0,freeVerified:true},limits:{requests:30,bytes:300000,active:1}}));
 await promisify(execFile)(process.execPath,['scripts/qbe-verify-onboarding.mjs',target,source,revision],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:60000});
 return s.getOnboardingResult({...scope,runId});
 }
 const first=await run('source','first','v1');
 assert.equal(first.verification.add.status,'unique_visible');
 assert.equal(first.verification.checkout.status,'missing');
 html='<button id="checkout">Checkout</button>';
 const second=await run('first','second','v2');
 assert.equal(second.verification.add.status,'missing');
 assert.equal(second.verification.checkout.status,'unique_visible');
 assert.equal(second.executionAuthorized,false);
 }finally{s.close();await new Promise(r=>server.close(r));fs.rmSync(dir,{recursive:true,force:true});}
});
