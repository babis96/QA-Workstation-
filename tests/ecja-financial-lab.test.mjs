import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium,firefox,webkit} from 'playwright';
import {financialCases,financialCase} from '../fixtures/ecja-financial-cases.mjs';
import {startFinancialFixture,readFinancialUi,verifyFinancialEvidence} from '../lib/ecja-financial-lab.mjs';

const catalog=JSON.parse(fs.readFileSync(new URL('../lib/ecja-catalog.json',import.meta.url),'utf8'));
async function observe(browser,fixture){
 const context=await browser.newContext({serviceWorkers:'block'});
 try{
  await context.route('**/*',route=>{
   const url=new URL(route.request().url());
   return url.origin===fixture.origin&&url.pathname==='/quote'&&!url.search?route.continue():route.abort();
  });
  const page=await context.newPage(),response=await page.goto(fixture.origin+'/quote');
  assert.equal(response.status(),200);
  const ui=await readFinancialUi(page);
  const apiResponse=await context.request.get(fixture.origin+'/api/quote',{maxRedirects:0});
  assert.equal(apiResponse.status(),200);
  const api=await apiResponse.json();
  return {sessionId:fixture.sessionId,ui,api};
 }finally{await context.close();}
}
test('all financial contracts bind to the original catalog and cover 20 variants',()=>{
 const cases=financialCases();
 assert.equal(cases.length,18);
 assert.equal(cases.reduce((n,c)=>n+c.variants.length,0),20);
 for(const c of cases)assert.equal(c.title,catalog.cases.find(row=>row.id===c.id)?.title,c.id);
 cases[0].variants[0].quote.totalMinor=0;
 assert.equal(financialCase('ECJA-T049').variants[0].quote.totalMinor,5125,'returned data cannot change contracts');
 assert.throws(()=>financialCase('ECJA-T048'),/CASE_UNKNOWN/);
});
test('local financial UI and API contracts across Chromium, Firefox and WebKit',{timeout:300000},async t=>{
 const browsers=[];
 try{
  for(const [name,type] of Object.entries({chromium,firefox,webkit})){
   const executablePath=name==='chromium'?process.env.QA_EH_CHROMIUM:undefined;
   browsers.push([name,await type.launch(executablePath?{executablePath}:{})]);
  }
  for(const item of financialCases())await t.test(item.id+' '+item.title,async()=>{
   for(const [index] of item.variants.entries()){
    const fixture=await startFinancialFixture(item.id,index);
    try{
     for(const [name,browser] of browsers){
      const evidence=await observe(browser,fixture);
      const proof=verifyFinancialEvidence(item.id,index,evidence);
      assert.equal(proof.scope,'local-synthetic-only',name);
      assert.equal(proof.sessionId,fixture.sessionId,name);
     }
    }finally{await fixture.close();}
   }
  });
  await t.test('one-cent UI and API defects are detected for each parity field',async()=>{
   const browser=browsers[0][1];
   const fields=['subtotalMinor','discountMinor','taxMinor','shippingMinor','totalMinor'];
   for(const [i,field] of fields.entries())for(const source of ['ui','api']){
    const caseId='ECJA-T'+String(62+i).padStart(3,'0');
    const fixture=await startFinancialFixture(caseId,0,{fault:{source,field}});
    try{
     const evidence=await observe(browser,fixture);
     assert.throws(()=>verifyFinancialEvidence(caseId,0,evidence),
      new RegExp('FINANCIAL_EVIDENCE_MISMATCH:'+source+':'+field));
    }finally{await fixture.close();}
   }
  });
  await t.test('revision, session and write boundaries fail closed',async()=>{
   const fixture=await startFinancialFixture('ECJA-T066');
   const wrong=await startFinancialFixture('ECJA-T066',0,{fault:{source:'api',field:'revision'}});
   try{
    const browser=browsers[0][1],evidence=await observe(browser,fixture),bad=await observe(browser,wrong);
    assert.throws(()=>verifyFinancialEvidence('ECJA-T066',0,bad),/REVISION_MISMATCH/);
    assert.throws(()=>verifyFinancialEvidence('ECJA-T066',0,{...evidence,api:bad.api}),/EVIDENCE_INVALID:api/);
    const context=await browser.newContext();
    try{
     assert.equal((await context.request.post(fixture.origin+'/api/quote',{maxRedirects:0})).status(),405);
     assert.equal((await context.request.get(fixture.origin+'/unapproved',{maxRedirects:0})).status(),404);
    }finally{await context.close();}
   }finally{await fixture.close();await wrong.close();}
   await assert.rejects(startFinancialFixture('ECJA-T999'),/CASE_UNKNOWN/);
   await assert.rejects(startFinancialFixture('ECJA-T049',1),/VARIANT_UNKNOWN/);
   await assert.rejects(startFinancialFixture('ECJA-T049',0,{fault:{source:'remote',field:'totalMinor'}}),/FAULT_INVALID/);
  });
 }finally{for(const [,browser] of browsers)await browser.close();}
});
