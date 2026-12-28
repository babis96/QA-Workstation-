import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
for(const status of [429,401,403])test('ECJA-'+(status===429?'T115':'T116')+' actual HTTP '+status+' stops subsequent browser traffic',async()=>{
 const hits=[];
 const server=createServer((req,res)=>{hits.push(req.url);res.writeHead(req.url==='/denied'?status:200,{'content-type':'text/html'});res.end('<title>Fixture</title>')});
 let browser;
 try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch();
 const context=await browser.newContext({serviceWorkers:'block'});
 await installFixtureBrowserGuard(context,origin,{requests:20,bytes:65536});
 const page=await context.newPage();
 await page.goto(origin+'/healthy');assert.equal(await page.title(),'Fixture');
 await assert.rejects(page.goto(origin+'/denied'));
 const count=hits.length;
 await assert.rejects(page.goto(origin+'/after'));
 await assert.rejects(page.goto(origin+'/denied'));
 assert.equal(hits.length,count);
 assert.equal(hits.filter(x=>x==='/denied').length,1);
 assert.ok(!hits.includes('/after'));
 await context.close();
 }finally{await browser?.close();server.closeAllConnections();await new Promise(r=>server.close(r))}
});
