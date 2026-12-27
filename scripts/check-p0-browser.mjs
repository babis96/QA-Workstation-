import { chromium } from '@playwright/test';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';

const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qa-report-browser-'));
process.env.QA_ENG_DIR=tmp;
const { server }=await import('../dashboard/server.mjs');
let color='navy';
const shop=http.createServer((req,res)=>{
  res.setHeader('Content-Type','text/html');
  res.end('<body style="background:'+color+'">Catalog</body>');
});
const start=async s=>{
  s.listen(0,'127.0.0.1');
  await once(s,'listening');
  return 'http://127.0.0.1:'+s.address().port;
};
let browser;
try {
  const api=await start(server);
  const baseUrl=await start(shop);
  const policyFile=path.join(tmp,'fixture-policy.json');
  fs.writeFileSync(policyFile,JSON.stringify({scope:{tenantId:'fixture',orderId:'order_a',runId:'run_a'},
    targetOrigin:baseUrl,storePath:path.join(tmp,'fixture-state.sqlite'),request:{requests:150,bytes:20000000,costCents:0,
    freeVerified:true,pages:1,durationMs:30000},limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
  process.env.QBE_LOCAL_POLICY=policyFile;
  const slug='fixture';
  const dir=path.join(tmp,slug);
  fs.mkdirSync(dir,{mode:0o700});
  const config=path.join(dir,'client-config.json');
  fs.writeFileSync(config,JSON.stringify({name:'Alpha Fixture',slug,baseUrl,
    hasApprovedPlan:true,plannedTotal:2,requiredIds:["CATALOG","VISUAL"],apiChecks:[{name:'CATALOG',method:'GET',path:'/',expectedStatus:200}]}),{mode:0o600});
  const run=script=>promisify(execFile)(process.execPath,['scripts/'+script+'.mjs',config],{timeout:60000});
  const capture=()=>run('init-visual-baseline').catch(e=>{if(e.code===2&&e.stdout.includes('REFERENCE_ONLY'))return e;throw e;});
  assert.match((await capture()).stdout,/REFERENCE_ONLY/);
  assert.match((await capture()).stdout,/PASS/);
  await run('run-client-audit');
  browser=await chromium.launch();
  const page=await browser.newPage();
  const response=await page.goto(api+'/report?slug='+slug);
  assert.equal(response.status(),200);
  assert.equal(await page.locator('figure img').first().evaluate(img=>img.naturalWidth),1440);
  const pdf=path.join(tmp,'report.pdf');
  await page.pdf({path:pdf,format:'A4',printBackground:true});
  const text=execFileSync('pdftotext',[pdf,'-'],{encoding:'utf8'});
  assert.match(text,/Alpha Fixture/);
  assert.match(text,/CATALOG/);
  assert.match(text,/\bGO\b/);
  assert.doesNotMatch(text,/Demo Shop|fakestoreapi|API-PRODUCT/);
  color='orange';
  await assert.rejects(capture(),e=>e.code===1 && e.stdout.includes('DIFF_EXCEEDS_THRESHOLD'));
  await assert.rejects(run('run-client-audit'),e=>e.code===3);
  await page.reload();
  assert.equal(await page.locator('figure img').count(),2);
  assert.match(await page.locator('body').innerText(),/GO WITH CONDITIONS/);
  assert.match(await page.locator('body').innerText(),/changed/);
  assert.equal((await page.goto(api+'/report?slug=missing')).status(),404);
  assert.equal(await page.locator('button').count(),0);
  console.log('P0_BROWSER_OK: Chromium reference, identical and changed pixels, PDF content, no-data export');
} finally {
  await browser?.close();
  server.close(); shop.close();
  fs.rmSync(tmp,{recursive:true,force:true});
}
