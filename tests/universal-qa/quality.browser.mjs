import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { compilePlan, profileFor } from '../../lib/universal-qa/contracts.mjs';
import { auditLocalQuality } from '../../lib/universal-qa/quality.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');

test('axe detects an unlabeled field and synthetic timing remains separate',async()=>{
  const server=createServer((req,res)=>{
    res.setHeader('content-type','text/html');
    res.end('<!doctype html><html lang="en"><head><title>Fixture</title></head><body><main><h1>Test</h1>'+
      (req.url==='/bad'?'<input type="text">':'<label>Name<input type="text"></label>')+'</main></body></html>');
  });
  server.listen(0,'127.0.0.1');await once(server,'listening');
  let browser;
  try{
    const origin='http://127.0.0.1:'+server.address().port;
    const grant={id:'g',tenant:'t',project:'p',build:'b',origin,paths:['/good','/bad'],
      actions:['read'],environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
    const cases=[
      {id:'good',path:'/good',capability:'accessibility',steps:[{action:'read',target:'a11yViolations',compare:'atMost',expected:0}]},
      {id:'bad',path:'/bad',capability:'accessibility',steps:[{action:'read',target:'a11yViolations',compare:'atMost',expected:0}]},
      {id:'timing',path:'/good',capability:'performance',steps:[{action:'read',target:'ttfbMs',compare:'atMost',expected:10000}]}
    ];
    const plan=compilePlan({profile:profileFor('website'),grant,cases});
    browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
    const r=await auditLocalQuality({browser,plan,grant,run:'r'});
    assert.deepEqual(r.results.map(x=>x.verdict),['PASS','FAIL','PASS']);
    assert.ok(r.results[1].actual>=1);assert.ok(r.results[2].actual>=0);
    assert.ok(r.limitations.includes('automated accessibility only'));
    await assert.rejects(auditLocalQuality({browser,plan,grant:{...grant,revoked:true},run:'r'}),/GRANT_CHANGED/);
  }finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
});
