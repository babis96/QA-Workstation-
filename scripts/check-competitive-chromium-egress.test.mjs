import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
test('Chromium fixture routing prevents cross-origin network hits and redirect escape',async()=>{
 let forbiddenHits=0;
 const forbidden=createServer((req,res)=>{forbiddenHits++;res.end('forbidden')});
 const allowed=createServer((req,res)=>{
 if(req.url==='/redirect'){res.writeHead(302,{location:other});res.end();return;}
 res.writeHead(200,{'content-type':'text/html'});res.end('<title>Allowed</title>');
 });
 let other,browser;
 const listen=s=>new Promise((resolve,reject)=>{s.once('error',reject);s.listen(0,'127.0.0.1',resolve)});
 try{
 await listen(forbidden);other='http://127.0.0.1:'+forbidden.address().port;
 await listen(allowed);const origin='http://127.0.0.1:'+allowed.address().port;
 browser=await chromium.launch();
 const context=await browser.newContext({serviceWorkers:'block'});
 await installFixtureBrowserGuard(context,origin,{requests:8,bytes:65536});
 const page=await context.newPage();
 await page.goto(origin);assert.equal(await page.title(),'Allowed');
 await assert.rejects(page.goto(other));
 await assert.rejects(page.goto(origin+'/redirect'));
 assert.equal(forbiddenHits,0);
 await context.close();
 }finally{
 try{await browser?.close()}finally{await Promise.all([allowed,forbidden].map(s=>new Promise(r=>s.close(r))))}
 }
});
