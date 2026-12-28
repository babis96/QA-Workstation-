import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync} from 'node:crypto';
import {chromium} from 'playwright';
import receipts from '../lib/evidence-receipt.cjs';
import {summarizeSignedTrace} from '../lib/private-trace-summary.mjs';

test('a real local browser trace produces only signed aggregate evidence',{timeout:60000},async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-browser-trace-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 const file=path.join(root,'trace.zip');
 try{
  const context=await browser.newContext({serviceWorkers:'block',offline:true});
  await context.route('**/*',route=>route.abort());
  await context.tracing.start({screenshots:false,snapshots:true,sources:false});
  const page=await context.newPage();
  await page.setContent('<main><p>PRIVATE_TRACE_CANARY</p></main>');
  assert.equal(await page.locator('p').textContent(),'PRIVATE_TRACE_CANARY');
  await context.tracing.stop({path:file});await context.close();
 }finally{await browser.close();}
 const bytes=fs.readFileSync(file),keys=generateKeyPairSync('ed25519');
 const expected={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
  caseId:'cart',engine:'chromium',viewport:{width:1280,height:720},findingId:'b'.repeat(64),
  kind:'trace',maskPolicy:'trace-counts-only-v1'};
 const receipt=receipts.sealEvidenceReceipt(bytes,expected,{signerId:'recorder_a',privateKey:keys.privateKey});
 const summary=summarizeSignedTrace(bytes,receipt,{tenantId:'tenant_a',expected,
  trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000});
 assert.ok(summary.counts.before>0&&summary.counts['frame-snapshot']>0);
 assert.doesNotMatch(JSON.stringify(summary),/PRIVATE_TRACE_CANARY/);
});
