import {test,expect,chromium} from '@playwright/test';
import {createServer} from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
test('guarded cart stock account checkout boundary healthy and faulty pairs',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-pairs-')),old=process.env.QBE_LOCAL_POLICY;
 const cases=['cart','stock','account','checkout'];
 let writes=0;
 const server=createServer((req,res)=>{
 if(req.method!=='GET'){writes++;res.writeHead(405);return res.end();}
 const [,kind,state]=req.url.split('/');const fault=state==='fault';
 const html={cart:'<button id="action" onclick="document.querySelector(\'#result\').textContent=\''+(fault?'0':'1')+'\'">Add</button><output id="result">0</output>',stock:'<button id="action" '+(fault?'':'disabled')+'>Add out of stock</button>',account:'<label>Email<input type="email" '+(fault?'':'required')+'></label>',checkout:'<button id="action" '+(fault?'':'disabled')+'>Place order</button>'}[kind];
 res.setHeader('content-type','text/html');res.end(html||'');
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port,policy=path.join(root,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({storePath:path.join(root,'store.sqlite'),scope:{tenantId:'pairs',orderId:'local',runId:'tb006'},request:{requests:30,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:30,bytes:1000000,active:1}}));process.env.QBE_LOCAL_POLICY=policy;
 let browser;
 try{await withReservedRunner(origin,async runner=>{
 browser=await chromium.launch();const context=await browser.newContext({serviceWorkers:'block'});await runner.guard(context);const page=await context.newPage();
 for(const kind of cases)for(const state of ['healthy','fault']){
 await page.goto(origin+'/'+kind+'/'+state);let valid;
 if(kind==='cart'){await page.locator('#action').click();valid=(await page.locator('#result').textContent())==='1';}
 else if(kind==='account'){valid=await page.locator('input').evaluate(e=>e.required);}
 else valid=await page.locator('#action').isDisabled();
 expect(valid,kind+'/'+state).toBe(state==='healthy');
 }
 expect(writes).toBe(0);
 });}finally{await browser?.close();await new Promise(r=>{server.close(r);server.closeAllConnections();});if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;fs.rmSync(root,{recursive:true,force:true});}
});
