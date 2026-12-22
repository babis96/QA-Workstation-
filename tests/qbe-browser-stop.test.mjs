import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
for(const status of [401,403,429])test('Chromium stops queued requests after '+status,async()=>{
 const hits=[];let entered;
 const first=new Promise(r=>entered=r);
 const server=http.createServer((req,res)=>{
 hits.push(req.url);
 if(req.url==='/deny'){entered();setTimeout(()=>{res.writeHead(status);res.end('denied');},150);}
 else res.end('<html>fixture</html>');
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
 browser=await chromium.launch();
 const context=await browser.newContext({serviceWorkers:'block'});
 await installFixtureBrowserGuard(context,origin,{requests:20,bytes:10000});
 const page=await context.newPage();await page.goto(origin);
 const denied=page.evaluate(()=>fetch('/deny').catch(()=>null));
 await first;
 const queued=page.evaluate(()=>Promise.all(['/a','/b','/c'].map(p=>fetch(p).then(()=>false,()=>true))));
 await denied;assert.deepEqual(await queued,[true,true,true]);
 assert.deepEqual(hits.filter(p=>p!=='/favicon.ico'),['/','/deny']);
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
});
