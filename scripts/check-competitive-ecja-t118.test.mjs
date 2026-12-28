import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
test('ECJA-T118 positive GET control and negative unapproved POST fixture',async()=>{
 const hits=[];
 const server=createServer((req,res)=>{hits.push(req.method);res.end('ok')});
 let browser;
 try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch();
 const context=await browser.newContext({serviceWorkers:'block'});
 await installFixtureBrowserGuard(context,url,{requests:8,bytes:65536});
 const page=await context.newPage();
 await page.goto(url);
 assert.ok(hits.includes('GET'));
 const result=await page.evaluate(async()=>{try{await fetch(location.href,{method:'POST',body:'fixture'});return 'allowed'}catch{return 'blocked'}});
 assert.equal(result,'blocked');
 assert.equal(hits.filter(m=>m==='POST').length,0);
 }finally{await browser?.close();server.closeAllConnections();await new Promise(r=>server.close(r))}
});
