import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../../lib/qbe-execution-gateway.mjs';
import {collectFixtureFindings} from '../../lib/qbe-fixture-findings.mjs';

test('Chromium checks distinct scoped query resources and stops after denial',async()=>{
  const heads=[];
  const server=http.createServer((req,res)=>{
    if(req.method==='HEAD'){
      heads.push(req.url);
      res.writeHead(req.url.startsWith('/denied')?403:req.url.includes('second')?410:404);
      res.end();return;
    }
    res.setHeader('content-type','text/html');
    res.end('<a href="/item?id=first">First</a><a href="/item?id=first#duplicate">Duplicate</a>'+
      '<a href="/item?id=second">Second</a><a href="/denied?id=private">Denied</a>'+
      '<a href="/later?id=private">Later</a>');
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  let browser;
  try{
    browser=await chromium.launch();
    const context=await browser.newContext({serviceWorkers:'block'});
    await installFixtureBrowserGuard(context,origin,{requests:20,bytes:100000});
    const page=await context.newPage();await page.goto(origin);
    const findings=await collectFixtureFindings(page,origin);
    assert.deepEqual(heads,['/item?id=first','/item?id=second','/denied?id=private']);
    assert.deepEqual(findings.map(f=>f.status),[404,410]);
    assert.notEqual(findings[0].target,findings[1].target);
    assert.ok(!JSON.stringify(findings).includes('id='));
  }finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
});
