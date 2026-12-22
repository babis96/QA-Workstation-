import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {createRequire} from 'node:module';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
test('operator stop during active browser request prevents queued network hits',async()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-active-stop-'));
 const file=path.join(dir,'store.sqlite');
 const runner=openStore(file),operator=openStore(file);
 let hits=0,notify,release;
 const entered=new Promise(r=>notify=r),hold=new Promise(r=>release=r);
 const server=http.createServer(async(req,res)=>{
 if(req.url==='/hold'){notify();await hold;}
 else if(req.url==='/queued')hits++;
 res.setHeader('content-type','text/html');res.end('fixture');
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const target='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
 browser=await chromium.launch();
 const context=await browser.newContext({serviceWorkers:'block'});
 await installFixtureBrowserGuard(context,target,{requests:20,bytes:100000},()=>runner.isExecutionStopped());
 const page=await context.newPage();await page.goto(target);
 const pending=page.evaluate(()=>Promise.allSettled([fetch('/hold'),fetch('/queued'),fetch('/queued')]));
 await entered;operator.setExecutionStop(true);release();
 const result=await pending;
 assert.equal(hits,0);assert.ok(result.every(x=>x.status==='rejected'));
 }finally{release();if(browser)await browser.close();await new Promise(r=>server.close(r));runner.close();operator.close();fs.rmSync(dir,{recursive:true,force:true});}
});
