import {preparePrivateFixtureExport,publishPrivateFixtureExport} from '../lib/private-fixture-export.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { renderReport,loadReport,digest } from '../dashboard/report-view.mjs';

const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qa-design-'));
const slug='fixture';
const dir=path.join(tmp,slug);
const client='Test Client';
const baseUrl='https://example.invalid';
fs.mkdirSync(path.join(dir,'reports'),{recursive:true});
fs.writeFileSync(path.join(dir,'client-config.json'),JSON.stringify({name:client,slug,baseUrl}));
const fixture=(rows,patch={})=>{
  fs.writeFileSync(path.join(dir,'reports','client-summary.json'),JSON.stringify({
    slug,client,baseUrl,timestamp:'2026-12-21T00:00:00Z',rows,hasApprovedPlan:true,plannedTotal:rows.length,...patch}));
  return loadReport(tmp,slug);
};
const browser=await chromium.launch();
try {
  const page=await browser.newPage();
  await page.route('**/*',route=>route.request().url().startsWith('data:')?route.continue():route.abort());
  async function check(id,model,expected,words=[]) {
    if (!expected) {
      assert.equal(model,null,id);
      console.log(id,'blocked as required');
      return;
    }
    assert.equal(model.contract.policyDecision,expected);
    await page.setContent(renderReport(model));
    await page.emulateMedia({media:'print'});
    const overflow=await page.locator('article,table,td,header').evaluateAll(nodes=>nodes.some(n=>n.scrollWidth>n.clientWidth+2));
    assert.equal(overflow,false,id+' horizontal overflow');
    const pdf=await page.pdf({format:'A4',printBackground:true,tagged:true,outline:true});
    const result=execFileSync('pdftotext',['-','-'],{input:pdf,encoding:'utf8'});
    const normalized=result.replace(/\s+/g,' ');
    for(const word of [expected,...words]) assert.ok(normalized.includes(word),id+' missing '+word);
    const count=result.split('\f').filter(p=>p.trim()).length;
    console.log(id,expected,count,'pages');
    if(id==='D01') {
      assert.equal(count,2);
      assert.equal(await page.locator('h1').count(),2);
      assert.ok(await page.locator('th').count()>=5);
      assert.equal(await page.locator('a[href^="#finding"]').count(),2);
      assert.equal(await page.locator('a').evaluateAll(nodes=>nodes.every(a=>document.getElementById(a.hash.slice(1))!==null)),true);
      assert.ok(!normalized.includes('Impact · HEALTHY'));
      await page.emulateMedia({media:'screen'});
      await page.setViewportSize({width:640,height:800});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await page.setViewportSize({width:1280,height:800});
      if(process.env.QA_DEMO_EXPORT){
        const plan=preparePrivateFixtureExport(process.env.QA_DEMO_EXPORT,['report.pdf']);
        publishPrivateFixtureExport(plan,{'report.pdf':pdf});
      }
    }
    if(id==='D07') assert.ok(count>2);
    if(id==='D08') assert.equal(await page.locator('figure img').evaluate(img=>img.naturalWidth),1440);
  }
  const demo=loadReport('engagements','demo-shop');
  assert.equal(demo.clientName,'Demo Shop');
  assert.equal(demo.baseUrl,'https://fakestoreapi.com');
  assert.equal(demo.contract.counts.total,3);
  await check('D01',demo,'INCOMPLETE',['API-PRODUCT','API-404','157','Review the product response headers']);
  const ok={id:'HOME',status:'PASS'};
  await check('D02',fixture([ok]),'GO',['No recorded exceptions']);
  await check('D03',fixture([]),null);
  await check('D04',fixture([{id:'PAY',status:'FAIL'},{id:'SHIP',status:'SKIP'}]),'NO-GO',['SHIP']);
  await check('D05',fixture([{id:'API-STATUS',status:'PASS',path:'/health'}]),'GO',['API audit']);
  await check('D06',fixture([4999,5000,5001].map(n=>({id:'CART-'+n,status:'PASS',browser:'WebKit',flow:'Καλάθι',manual:true,task:'Πληρωμή',money:{currency:'EUR',expectedCents:n,uiCents:n===5000?5500:n,apiCents:n,quantity:1,thresholdCents:5000}}))),'NO-GO',['49.99','50.01','55.00','Καλάθι','WebKit']);
  await check('D07',fixture(Array.from({length:25},(_,i)=>({id:'TEST-'+(i+1),status:'WARN',details:'Έλεγχος προϊόντων και παραγγελιών'}))),'GO WITH CONDITIONS',['TEST-25','Έλεγχος']);
  const shot=await browser.newPage({viewport:{width:1440,height:900}});
  await shot.setContent('<h1>Reference sample</h1>');
  const bytes=await shot.screenshot();
  fs.mkdirSync(path.join(dir,'visual-baseline'));
  fs.writeFileSync(path.join(dir,'visual-baseline','desktop-home.png'),bytes);
  await check('D08',fixture([ok],{referenceHash:digest(bytes)}),'GO',['Reference only']);
  await check('D09',fixture([ok],{context:{build:'b2',retests:[{id:'BUG-9',state:'Reopened',previousBuild:'b1'}]}}),'NO-GO',['BUG-9','Reopened']);
  await check('D10',fixture([ok],{slug:'foreign'}),null);
  assert.equal(fixture([ok],{context:{scope:'synthetic_pii'}}),null);
  await check('D11',fixture([{id:'LIST',status:'WARN',owner:'Product owner',due:'2026-12-24'}]),'GO WITH CONDITIONS',['Product owner','2026-12-24']);
  await check('D12',fixture([ok],{hasCorruptEvidence:true}),null);
} finally {
  await browser.close();
  fs.rmSync(tmp,{recursive:true,force:true});
}
