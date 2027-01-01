import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { compilePlan, profileFor } from '../../lib/universal-qa/contracts.mjs';
import { inspectLocalFixture } from '../../lib/universal-qa/web-fixture.mjs';
import { formCases } from '../../lib/universal-qa/forms.mjs';
import { executeLocalPlan } from '../../lib/universal-qa/execute.mjs';

const playwright = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');

test('real browser: bounded local navigation, form inventory and missing page', async () => {
  const requests=[];
  const server=createServer((req,res)=>{
    requests.push([req.method,req.url]);
    res.setHeader('content-type','text/html');
    if(req.url==='/') return res.end(
      '<!doctype html><title>Fixture</title><a href="/about">About</a>'+
      '<a href="/missing">Missing</a><a href="/private">Private</a>'+
      '<a href="https://example.test/">External</a><a href="/about?token=x">Query</a>'+
      '<form method="post"><label>Email<input type="email" required></label></form>');
    if(req.url==='/about') return res.end('<!doctype html><title>About</title><a href="/">Home</a>');
    res.statusCode=404; res.end('Not found');
  });
  server.listen(0,'127.0.0.1'); await once(server,'listening');
  const origin='http://127.0.0.1:'+server.address().port;
  const paths=['/','/about','/missing'];
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin,environment:'fixture',
    revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0,paths,actions:['read']};
  const plan=compilePlan({profile:profileFor('website'),grant,cases:paths.map((path,i)=>({
    id:'case'+i,capability:'navigation',path,steps:[{action:'read',target:'page',compare:'equals',expected:200}]
  }))});
  let browser;
  try {
    browser=await playwright.chromium.launch({executablePath:process.env.CHROMIUM_BIN || undefined,args:['--no-sandbox']});
    const execution=await executeLocalPlan({browser,plan,grant,startPath:'/',run:'run1'});
    const result=execution.inspection;
    assert.equal(execution.summary.counts.PASS,2);
    assert.equal(execution.summary.counts.FAIL,1);
    assert.equal(execution.results[2].actual,404);
    assert.deepEqual(result.records.map(r=>[r.path,r.status]),[['/',200],['/about',200],['/missing',404]]);
    assert.equal(result.records[0].forms[0].fields[0].required,true);
    assert.equal(result.records[0].rejected.scope,1);
    assert.equal(result.records[0].rejected.external,1);
    assert.equal(result.records[0].rejected.query,1);
    assert.equal(requests.some(([m,p])=>m!=='GET'||!paths.includes(p)),false);
    assert.equal(result.usage.pages,3);
    await assert.rejects(inspectLocalFixture({browser,plan,grant,startPath:'/',isStopped:()=>true}),/STOPPED/);
    await assert.rejects(inspectLocalFixture({browser,plan,grant,startPath:'/',limits:{pages:99}}),/BROWSER_BUDGET/);
    await assert.rejects(inspectLocalFixture({browser,plan,grant:{...grant,revision:2},startPath:'/'}),/GRANT_CHANGED/);
    const page=await browser.newPage();
    try {
      await page.setContent('<input id="email" type="email" required><input id="n" type="number" min="2" max="6" step="2">');
      for (const [selector,field] of [['#email',{type:'email',required:true}],['#n',{type:'number',min:2,max:6,step:2}]]) {
        for(const c of formCases(field)) {
          await page.locator(selector).fill(c.value);
          assert.equal(await page.locator(selector).evaluate(el=>el.checkValidity()),c.valid,c.name);
        }
      }
    } finally { await page.close(); }
  } finally {
    await browser?.close();
    await new Promise(resolve=>server.close(resolve));
  }
});
