import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url));
const sha=b=>createHash('sha256').update(b).digest('hex');
test('private draft uses the reviewed report as its primary files',{timeout:240000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-client-draft-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const file=(name,value)=>{const p=path.join(dir,name);fs.writeFileSync(p,JSON.stringify(value),{mode:0o600});return p;};
 const scope={client:'fixture',environment:'local',origin:'http://127.0.0.1',id:'cart',variant:'default'};
 const result=(status,error,id)=>({projectName:'chromium',status,expectedStatus:'passed',
  annotations:[{type:'checkout-scope',description:JSON.stringify({...scope,id})}],
  results:[{status:status==='expected'?'passed':'failed',...(error?{errors:[{message:error}]}:{})}]});
 const input=file('results.json',{stats:{startTime:'2026-12-31T12:00:00Z',expected:1,unexpected:1,skipped:0,flaky:0},
  suites:[{title:'Controlled shop · checkout',specs:[
   {title:'Cart',tests:[result('unexpected','CART-SUBTOTAL\nReceived: "23.98"','cart')]},
   {title:'Checkout',tests:[result('expected',undefined,'checkout')]}]}]});
 const scopePath=file('scope.json',{target:'http://127.0.0.1/',paths:['/cart']});
 const policy=file('policy.json',{scope:{tenantId:'fixture',orderId:'order',runId:'run'},testScopePath:scopePath});
 const dest=path.join(dir,'delivery');
 const env={...process.env,QBE_LOCAL_POLICY:policy,QA_SYNTHETIC_DEMO:'1',QA_REPORT_LANG:'el'};
 for(const k of Object.keys(env))if(k.startsWith('QBE_')&&k!=='QBE_LOCAL_POLICY')delete env[k];
 const child=spawn(process.execPath,[path.join(root,'scripts/client-report.mjs'),input,'Controlled shop',dest],
  {cwd:root,env,stdio:['ignore','pipe','pipe']});
 let stdout='',stderr='';child.stdout.on('data',x=>stdout+=x);child.stderr.on('data',x=>stderr+=x);
 const exit=await new Promise((resolve,reject)=>{child.once('error',reject);child.once('close',resolve);});
 assert.equal(exit,0,stderr);assert.match(stdout,/approval_required/);
 const pending=dest+'.pending',manifest=JSON.parse(fs.readFileSync(path.join(pending,'receipt.json')));
 assert.equal(fs.existsSync(dest),false);
 for(const [primary,localized] of [['index.html','premium-el.html'],['report.pdf','premium-el.pdf']]){
  const a=fs.readFileSync(path.join(pending,primary)),b=fs.readFileSync(path.join(pending,localized));
  assert.deepEqual(a,b);assert.equal(manifest.files[primary],sha(a));
 }
 assert.match(fs.readFileSync(path.join(pending,'index.html'),'utf8'),/ΑΠΑΙΤΕΙΤΑΙ ΕΛΕΓΧΟΣ|NO-GO/);
 assert.equal(fs.readFileSync(path.join(pending,'report.pdf')).subarray(0,5).toString(),'%PDF-');
});
