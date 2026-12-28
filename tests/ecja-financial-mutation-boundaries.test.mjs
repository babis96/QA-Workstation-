import test from 'node:test';
import assert from 'node:assert/strict';
import {financialCases} from '../fixtures/ecja-financial-cases.mjs';
import {startFinancialFixture,readFinancialUi,verifyFinancialEvidence} from '../lib/ecja-financial-lab.mjs';

// Parse only the closed HTML grammar emitted by the local fixture. Browser
// rendering and accessibility are verified separately by the Playwright gate.
function decode(text){
 const entities={'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"};
 return text.replace(/&(?:amp|lt|gt|quot|#39);/g,m=>entities[m]);
}
function fixturePage(html){
 const match=/<main id="quote" data-case="([^"]+)" data-session="([^"]+)" data-revision="(\d+)">/.exec(html);
 assert.ok(match,'fixture quote element is missing');
 const outputs=[...html.matchAll(/<output data-field="([A-Za-z]+)">([^<]*)<\/output>/g)]
  .map(([,field,text])=>({getAttribute:()=>field,textContent:decode(text)}));
 const attrs={'data-case':decode(match[1]),'data-session':decode(match[2]),'data-revision':match[3]};
 const root={getAttribute:key=>attrs[key],querySelectorAll:()=>outputs};
 return {locator:selector=>{assert.equal(selector,'main#quote');return {evaluate:async fn=>fn(root)};}};
}
async function observe(id,index,fault){
 const fixture=await startFinancialFixture(id,index,fault?{fault}:{});
 try{
  const [uiResponse,apiResponse]=await Promise.all([
   fetch(fixture.origin+'/quote'),fetch(fixture.origin+'/api/quote')]);
  assert.equal(uiResponse.status,200);assert.equal(apiResponse.status,200);
  const [html,api]=await Promise.all([uiResponse.text(),apiResponse.json()]);
  return {sessionId:fixture.sessionId,ui:await readFinancialUi(fixturePage(html)),api};
 }finally{await fixture.close();}
}
test('every local financial contract accepts its real HTTP HTML and API bytes', {timeout:120000},async()=>{
 let variants=0;
 for(const item of financialCases())for(const index of item.variants.keys()){
  const evidence=await observe(item.id,index);
  assert.equal(verifyFinancialEvidence(item.id,index,evidence).scope,'local-synthetic-only',item.id);
  variants++;
 }
 assert.equal(variants,20);
});
test('every local financial contract rejects altered amounts independently in HTML and API', {timeout:120000},async()=>{
 let rejected=0;
 for(const item of financialCases())for(const index of item.variants.keys()){
  for(const field of ['subtotalMinor','discountMinor','taxMinor','shippingMinor','totalMinor']){
   for(const source of ['ui','api']){
    const evidence=await observe(item.id,index,{source,field});
    assert.throws(()=>verifyFinancialEvidence(item.id,index,evidence),
     new RegExp('FINANCIAL_EVIDENCE_MISMATCH:'+source+':'+field),item.id+' '+index+' '+source+' '+field);
    rejected++;
   }
  }
 }
 assert.equal(rejected,200);
});
test('every local financial contract rejects a changed API revision and foreign session', {timeout:120000},async()=>{
 let rejected=0;
 for(const item of financialCases())for(const index of item.variants.keys()){
  const good=await observe(item.id,index),bad=await observe(item.id,index,{source:'api',field:'revision'});
  assert.throws(()=>verifyFinancialEvidence(item.id,index,bad),/REVISION_MISMATCH/,item.id);
  assert.throws(()=>verifyFinancialEvidence(item.id,index,{...good,api:bad.api}),/EVIDENCE_INVALID:api/,item.id);
  rejected++;
 }
 assert.equal(rejected,20);
});
