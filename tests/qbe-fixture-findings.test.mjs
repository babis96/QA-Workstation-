import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
import {collectFixtureFindings} from '../lib/qbe-fixture-findings.mjs';
test('guarded Chromium collects local fixture findings',async()=>{
 const server=http.createServer((req,res)=>{
 if(req.url==='/missing'){res.writeHead(404);res.end();return;}
 res.setHeader('content-type','text/html');res.end('<div style="width:3000px">fixture</div><a href="/missing">broken</a><img src="/missing"><a href="https://example.org">external</a>');
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;let browser;
 try{
 browser=await chromium.launch();
 const context=await browser.newContext({serviceWorkers:'block',viewport:{width:800,height:600}});
 await installFixtureBrowserGuard(context,origin,{requests:20,bytes:100000});
 const page=await context.newPage();await page.goto(origin);
 const findings=await collectFixtureFindings(page,origin);
 assert.deepEqual(findings.map(f=>f.rule).sort(),['broken-image','broken-link','horizontal-overflow','missing-alt']);
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
});
