import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { startWorkspaceServer } from '../../lib/universal-qa/workspace-server.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

test('local dashboard completes scoped CRUD, independent review and private delivery',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-ui-'));let app,browser;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=(role,subject=role,tenant='tenant')=>issueToken(key,{role,subject,tenant,project:'project'});
    const operator=token('operator'),runner=token('runner'),reviewer=token('reviewer'),
      owner=token('owner'),recipient=token('recipient','client');
    app=await startWorkspaceServer({stateDir:dir,port:0,fixturePort:0});
    const call=async(path,t,data)=>{
      const r=await fetch(app.url+path,{method:data===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+t,...(data===undefined?{}:{'content-type':'application/json'})},
        ...(data===undefined?{}:{body:JSON.stringify(data)})});
      return {status:r.status,body:await r.json()};
    };
    assert.equal((await fetch(app.url+'/v1/runs')).status,401);
    assert.equal((await fetch(app.url+'/v1/runs',{headers:{authorization:'Bearer '+operator,origin:'https://example.test'}})).status,403);
    assert.equal((await call('/v1/runs',recipient)).status,401);
    browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const connect=async (t,role)=>{await page.fill('#token',t);await page.click('#connect');
      await page.waitForFunction(role=>document.querySelector('#identity').textContent.endsWith(' · '+role),role);};
    await page.goto(app.url);await connect(operator,'operator');
    await page.click('#market-sample');await page.waitForFunction(()=>document.querySelector('#market-import').value.includes('Contit'));
    await page.click('#market-preview');await page.waitForFunction(()=>!document.querySelector('#market-commit').disabled);
    await page.click('#market-commit');await page.waitForFunction(()=>document.querySelector('#import-output').textContent.includes('created'));
    const prospects=(await call('/v1/prospects',operator)).body;
    assert.equal(prospects.length,11);
    await page.fill('#offer-prospect',prospects[0].id);await page.click('#offer-draft');
    await page.waitForFunction(()=>document.querySelector('#market-output').textContent.includes('uqa-scoped-offer/1'));
    const draft=(await call('/v1/prospects/'+prospects[0].id+'/offer',operator)).body;
    assert.equal(draft.externalSend,'not_enabled');
    assert.equal((await call('/v1/prospects/'+prospects[0].id+'/offer',token('operator','other','other'))).status,404);
    assert.equal((await call('/v1/prospects/'+prospects[0].id+'/offer',recipient)).status,401);
    await page.selectOption('#preset','ai');await page.click('#template');
    await page.waitForFunction(()=>document.querySelector('#driver').value==='ai');
    await page.selectOption('#preset','crud');await page.click('#template');
    await page.click('#save');await page.waitForFunction(()=>document.querySelector('#digest').textContent.startsWith('Plan '));
    const id=await page.inputValue('#runid');await page.click('#enqueue');
    await page.waitForFunction(()=>document.querySelector('#selected').value.startsWith('run-'));
    await connect(runner,'runner');await page.fill('#selected',id);await page.selectOption('#driver','crud');
    await page.click('#inspect');await page.waitForFunction(()=>document.querySelector('#report').textContent.includes('queued'));
    await page.click('#execute');
    let run;
    for(let i=0;i<100;i++){run=await call('/v1/runs/'+id,runner);if(run.body.state==='reconciled')break;await wait(100);}
    assert.equal(run.body.state,'reconciled',JSON.stringify(run));
    assert.equal(run.body.report.summary.counts.PASS,5);
    assert.equal((await call('/v1/runs/'+id,token('operator','other','other'))).status,404);
    await connect(reviewer,'reviewer');await page.fill('#selected',id);await page.click('#inspect');
    await page.waitForFunction(()=>document.querySelector('#report').textContent.includes('reconciled'));
    await page.click('#approve');await page.waitForFunction(()=>document.querySelector('#report').textContent.includes('"approved"'));
    const prospect=await call('/v1/prospects',operator,{revision:0,prospect:{name:'Synthetic SaaS',
      website:'https://example.com/',segment:'saas',needs:[],proofRuns:[id],
      sources:[{kind:'docs',url:'https://example.com/docs',observedAt:Date.now(),supports:['saas-crud']}]}});
    assert.equal(prospect.status,200);
    await connect(owner,'owner');
    await page.fill('#offer-prospect',prospect.body.id);await page.click('#engagement-template');
    const template=JSON.parse(await page.inputValue('#engagement-create-input'));
    template.scope=['saas-crud'];template.priceCents=5000;
    await page.fill('#engagement-create-input',JSON.stringify(template));await page.click('#engagement-create');
    await page.waitForFunction(()=>document.querySelector('#engagement-output').textContent.includes('"draft"'));
    await page.click('#engagement-prepare');await page.click('#engagement-change');
    await page.waitForFunction(()=>document.querySelector('#engagement-output').textContent.includes('"issued"'));
    await page.selectOption('#engagement-action','authorize');await page.click('#engagement-prepare');
    await page.waitForFunction(()=>document.querySelector('#engagement-change-input').value.includes('quoteDigest'));
    const approval=JSON.parse(await page.inputValue('#engagement-change-input'));
    Object.assign(approval,{reference:'test-approval',targetOrigin:'https://staging.example.com',
      approvedAt:Date.now(),expiresAt:Date.now()+86400000});
    await page.fill('#engagement-change-input',JSON.stringify(approval));await page.click('#engagement-change');
    await page.waitForFunction(()=>document.querySelector('#engagement-output').textContent.includes('"authorized"'));
    await page.selectOption('#engagement-action','close');await page.click('#engagement-prepare');
    await page.click('#engagement-change');
    await page.waitForFunction(()=>document.querySelector('#engagement-output').textContent.includes('"closed"'));
    await page.fill('#selected',id);await page.click('#inspect');
    await page.waitForFunction(()=>document.querySelector('#report').textContent.includes('"approved"'));
    await page.fill('#recipient','client');await page.click('#publish');
    await page.waitForFunction(()=>document.querySelector('#delivery').value.startsWith('d-'));
    const delivery=await page.inputValue('#delivery');
    assert.equal((await call('/v1/deliveries/'+delivery,recipient)).status,200);
    assert.equal((await call('/v1/deliveries/'+delivery,token('recipient','wrong'))).status,403);
    await connect(recipient,'recipient');await page.fill('#delivery',delivery);await page.click('#read');
    await page.waitForFunction(()=>document.querySelector('#output').textContent.includes('reportDigest'));
    for(const format of ['html','csv','pdf']){
      const exported=await fetch(app.url+'/v1/deliveries/'+delivery+'/export?format='+format+'&lang=en',
        {headers:{authorization:'Bearer '+recipient}});
      assert.equal(exported.status,200);
      const bytes=Buffer.from(await exported.arrayBuffer());assert.ok(bytes.length>100);
      if(format==='pdf')assert.equal(bytes.subarray(0,4).toString(),'%PDF');
      if(format==='html')assert.ok(bytes.toString().includes('No customer system was tested'));
    }
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    assert.equal((await call('/v1/deliveries/'+delivery+'/revoke',owner,{})).status,200);
    assert.equal((await call('/v1/deliveries/'+delivery,recipient)).status,403);
    assert.equal((await fetch(app.url+'/v1/deliveries/'+delivery+'/export?format=pdf',
      {headers:{authorization:'Bearer '+recipient}})).status,403);
  }finally{await browser?.close();await app?.close();rmSync(dir,{recursive:true,force:true});}
});

test('workspace worker runs an actual browser fixture and persists redacted evidence',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-web-worker-'));let app;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=role=>issueToken(key,{role,subject:role,tenant:'tenant',project:'project'});
    const operator=token('operator'),runner=token('runner');
    app=await startWorkspaceServer({stateDir:dir,port:0,fixturePort:0});
    const call=async(path,t,data)=>{
      const r=await fetch(app.url+path,{method:data===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+t,...(data===undefined?{}:{'content-type':'application/json'})},
        ...(data===undefined?{}:{body:JSON.stringify(data)})});
      return {status:r.status,body:await r.json()};
    };
    const grant={id:'g',tenant:'tenant',project:'project',build:'b',origin:app.fixtureOrigin,paths:['/'],
      actions:['read'],environment:'fixture',revision:1,expiresAt:Date.now()+600000,revoked:false,costCents:0};
    const p=await call('/v1/plans',operator,{profile:'website',grant,cases:[{id:'home',path:'/',capability:'navigation',
      steps:[{action:'read',target:'page',compare:'equals',expected:200}]}]});
    assert.equal(p.status,200,JSON.stringify(p));
    assert.equal((await call('/v1/plans',operator,{profile:'website',grant:{...grant,origin:'http://127.0.0.1:1'},cases:[]})).status,400);
    const q=await call('/v1/runs',operator,{id:'web-run',planDigest:p.body.planDigest});assert.equal(q.status,200);
    assert.equal((await call('/v1/runs/web-run/execute',runner,{revision:q.body.revision,driver:'web'})).status,202);
    let r;
    for(let i=0;i<150;i++){r=await call('/v1/runs/web-run',runner);if(!['queued','running'].includes(r.body.state))break;await wait(100);}
    assert.equal(r.body.state,'reconciled',JSON.stringify(r));
    assert.equal(r.body.report.summary.counts.PASS,1);
    const eid=r.body.report.results[0].evidence[0];
    const ev=await call('/v1/runs/web-run/evidence/'+eid,runner);
    assert.equal(ev.status,200);assert.equal(ev.body.id,eid);
  }finally{await app?.close();rmSync(dir,{recursive:true,force:true});}
});
