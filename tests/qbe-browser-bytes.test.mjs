import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
test('browser enforces cumulative decoded body budget', {timeout:30000},async()=>{
 const server=createServer((req,res)=>{res.setHeader('content-type','text/html');res.end(req.url==='/'?'hello':'x'.repeat(100));});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try {
  const url='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch();
  const context=await browser.newContext({serviceWorkers:'block'});
  await installFixtureBrowserGuard(context,url,{requests:5,bytes:10});
  const page=await context.newPage();
  await page.goto(url);
  assert.equal(await page.locator('body').innerText(),'hello');
  assert.equal(await page.evaluate(()=>fetch('/large').then(()=>true,()=>false)),false);
 } finally {
  if(browser) await browser.close();
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
 }
});
