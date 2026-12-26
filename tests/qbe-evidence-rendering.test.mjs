import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {stageDelivery} from '../lib/phase-eh-service.mjs';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {sealFixtureCapture} from '../lib/scoped-evidence.mjs';
import delivery from '../lib/qbe-delivery.cjs';
const sha=value=>createHash('sha256').update(value).digest('hex');

// This tests rendering and package verification with constructed observations.
// It does not certify execution in Firefox or WebKit.
test('unbound fixture audits are rejected and bilingual reports render real PDFs',async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-evidence-render-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const executablePath=process.env.QA_EH_CHROMIUM||undefined;
 const browser=await chromium.launch(executablePath?{executablePath}:{});
 let bytes;
 try{
  const page=await browser.newPage();
  await page.setContent('<!doctype html><main>Controlled fixture</main>');
  bytes=await page.screenshot({type:'png'});
 }finally{await browser.close();}
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const caseDigest='a'.repeat(64),targetDigest='b'.repeat(64),viewport={width:1280,height:720};
 const scopeRevision=delivery.canonicalScopeDigest({scope,caseDigest,targetDigest});
 const findingId=sha('controlled-finding');
 const results=['chromium','firefox','webkit'].map(engine=>({
  id:'cart',engine,viewport,identity:engine+':cart',status:engine==='chromium'?'unexpected':'expected',
  findingId:engine==='chromium'?findingId:null,visibleCount:engine==='chromium'?0:1,
  findings:[],financial:[],reason:'SELECTOR_UNRESOLVED',provenance:{route:'/cart'}
 }));
 const image=sealFixtureCapture({scope,scopeRevision,caseId:'cart',engine:'chromium',viewport,
  findingId:sha(JSON.stringify([findingId,'selector'])),maskPolicy:'fixture-private-fields-v1',bytes});
 const audit={scope,caseDigest,targetDigest,scopeRevision,viewports:[viewport],synthetic:true,complete:true,
  results,images:[image]};
 await assert.rejects(stageDelivery(audit,{directory:path.join(root,'pending'),executablePath}),/BINDING_INVALID/);
 assert.equal(fs.existsSync(path.join(root,'pending')),false);
 const runKey=sha('rendering-run'),client='Controlled shop';
 const coverage=[{identity:'chromium:cart',name:'cart',scope:{id:'cart'},site:client,project:'chromium',status:'unexpected'}];
 const data={client,synthetic:true,runKey,coverage,failures:[{identity:'chromium:cart',status:'unexpected',error:'Selector unavailable'}],
  manual:[],history:[{runKey,t:new Date().toISOString(),passed:0,failed:1,skipped:0,flaky:0}]};
 const renderBrowser=await chromium.launch(executablePath?{executablePath}:{});
 try{
  const page=await renderBrowser.newPage({javaScriptEnabled:false,serviceWorkers:'block'});
  await page.route('**/*',route=>route.abort());
  for(const lang of ['el','en']){
   const html=renderPremium(data,lang);
   assert.match(html,/Controlled shop/);
   await page.setContent(html);
   const pdf=await page.pdf({format:'A4',printBackground:true});
   assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
   assert.ok(pdf.length>1000);
  }
 }finally{await renderBrowser.close();}
});
