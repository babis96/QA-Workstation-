import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { auditLocalForms } from '../../lib/universal-qa/form-fixture.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');

test('native form validation runs synthetic values and detects a seeded validation fault',async()=>{
  const requests=[];
  const server=createServer((req,res)=>{
    requests.push(req.method);
    res.setHeader('content-type','text/html');
    res.end('<!doctype html><html lang="en"><title>Form</title><form>'+
      '<label>Name<input required minlength="3" maxlength="5"></label>'+
      '<label>Email<input type="email" required></label>'+
      '<label>Count<input type="number" min="2" max="6" step="2"></label></form>'+
      (req.url==='/bad'?'<script>document.querySelector("input").addEventListener("input",e=>e.target.setCustomValidity(e.target.value?"fault":""))</script>':'')+'</html>');
  });
  server.listen(0,'127.0.0.1');await once(server,'listening');
  let browser;
  try{
    const origin='http://127.0.0.1:'+server.address().port,paths=['/good','/bad'];
    const grant={id:'g',tenant:'t',project:'p',build:'b',origin,paths,actions:['validate'],
      environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
    const plan=compilePlan({profile:profileFor('website'),grant,cases:paths.map((path,i)=>({
      id:'c'+i,path,capability:'forms',steps:[{action:'validate',target:'formMismatches',compare:'atMost',expected:0}]
    }))});
    browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
    const r=await auditLocalForms({browser,plan,grant,run:'r'});
    assert.deepEqual(r.results.map(x=>x.verdict),['PASS','FAIL']);
    assert.ok(r.results[1].actual>0);
    assert.ok(r.evidence[0].checks.length>10);
    assert.ok(requests.every(m=>m==='GET'));
  }finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
});
