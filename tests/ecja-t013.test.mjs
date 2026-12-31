import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createT013Shop} from '../fixtures/ecja-t013-shop.mjs';
import {prepareEcjaCase,runEcjaCase} from '../lib/ecja-runner-registry.mjs';
const prepareT013=args=>prepareEcjaCase('ECJA-T013',args);
const runT013=args=>runEcjaCase('ECJA-T013',args);
import {stageDelivery} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';
import {executeEcjaBatches} from '../lib/ecja-batches.mjs';
import {planEcja,catalog,executeApprovedEcjaPlan} from '../lib/ecja-plan.mjs';
test('T013 verifies title and EUR24, reports missing price and denies unapproved access',{timeout:300000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-t013-')),prior=process.env.QBE_LOCAL_POLICY;
 const store=storeModule.openStore(path.join(dir,'state.sqlite'));
 const good=await createT013Shop(),bad=await createT013Shop({missingPrice:true});
 t.after(async()=>{await good.close();await bad.close();store.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const policy=path.join(dir,'policy.json'),executablePath=process.env.QA_EH_CHROMIUM;
 for(const [index,shop] of [good,bad].entries()){
  const scope={tenantId:'tenant_a',orderId:'order_'+index,runId:'run_'+index};
  fs.writeFileSync(policy,JSON.stringify({scope,storePath:path.join(dir,'state.sqlite'),
   request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
   limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
  process.env.QBE_LOCAL_POLICY=policy;
  const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('t013'),status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
   allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
  const args={store,scope,target:shop.url,permission,executablePaths:executablePath?{chromium:executablePath}:{}};
  await assert.rejects(prepareT013({...args,permission:{...permission,status:'REVOKED'}}),/PERMISSION_DENIED/);
  await assert.rejects(runT013(args),/approval_required/);
  assert.equal(shop.hits.length,0,'denied before any network request');
  const review=await prepareT013(args);
  confirmTestFixtureReview(store,scope,review);
  store.approveFixtureExecution(scope,review.authorizationDigest,'fixture_reviewer');
  const observation={adapter:'Shopify',capabilities:[],selectors:{}};
  let result;
  if(index){
   const batch=await executeEcjaBatches({ids:catalog.map(c=>c.id),scope,
    limits:{requests:100,bytes:5000000,durationMs:300000},resolveArgs:()=>args});
   assert.equal(batch.results.length,121);
   assert.equal(batch.results.filter(r=>r.reason==='RUNNER_UNAVAILABLE').length,120);
   const executed=batch.results.find(r=>r.id==='ECJA-T013');
   assert.equal(executed.status,'executed');
   assert.ok(batch.budget.requests>0);
   result={...executed,plan:planEcja(observation,'chromium',{scope,scopeRevision:executed.audit.scopeRevision,
    receipts:executed.executionReceipts.filter(r=>r.payload.project==='chromium')})};
  }else{
   const approved=await executeApprovedEcjaPlan({entries:[{id:'ECJA-T013',authorizationDigest:review.authorizationDigest,requires:[]}],
    scope,project:'chromium',observation,limits:{requests:100,bytes:5000000,durationMs:300000},resolveArgs:()=>args});
   assert.equal(approved.execution.results[0].status,'executed');
   result={...approved.execution.results[0],plan:approved.plan};
  }
  const {audit,executionReceipts,plan}=result;
  assert.equal(plan.coverage.counts[index?'failed':'passed'],1);
  assert.equal(plan.coverage.counts.blocked,120,'missing cases stay visible');
  assert.equal(plan.cases.find(c=>c.id==='ECJA-T013').status,index?'failed':'passed');
  const receipt=executionReceipts.find(r=>r.payload.project==='chromium');
  const context={scope,scopeRevision:audit.scopeRevision,receipts:[receipt]};
  assert.throws(()=>planEcja(observation,'firefox',context),/RECEIPT_SCOPE_MISMATCH/);
  assert.throws(()=>planEcja(observation,'chromium',{...context,scope:{...scope,tenantId:'tenant_b'}}),/RECEIPT_SCOPE_MISMATCH/);
  assert.throws(()=>planEcja(observation,'chromium',{...context,scopeRevision:'other'}),/RECEIPT_SCOPE_MISMATCH/);
  assert.throws(()=>planEcja(observation,'chromium',{...context,receipts:[receipt,receipt]}),/DUPLICATE_RECEIPT/);
  const forged=structuredClone(receipt);forged.payload.status=index?'expected':'unexpected';
  assert.throws(()=>planEcja(observation,'chromium',{...context,receipts:[forged]}),/SIGNATURE_INVALID/);
  assert.equal(audit.results.length,3);
  assert.equal(audit.usage.pages,6);assert.ok(audit.usage.requests>=6&&audit.usage.bytes>0);
  assert.ok(audit.results.every(r=>r.status===(index?'unexpected':'expected')));
  if(index){
   assert.ok(audit.results.every(r=>r.findings.some(f=>f.field==='priceMinor'&&f.confirmed)));
   assert.equal(audit.images.length,6);
   const staged=await stageDelivery(audit,{directory:path.join(dir,'pending'),site:'T013 fixture',executablePath});
   const receipt=JSON.parse(fs.readFileSync(path.join(staged.directory,'receipt.json')));
   assert.equal(receipt.captureProvenance.length,6);
   assert.ok(receipt.captureProvenance.every(p=>p.maskPolicy==='fixture-private-fields-v1'));
   assert.ok(receipt.results.every(r=>r.status==='unexpected'));
   const html=fs.readFileSync(path.join(staged.directory,'premium-en.html'),'utf8');
   assert.match(html,/Open \/product\/t42 in chromium/i);assert.match(html,/charged amount was not verified/i);assert.doesNotMatch(html,/PRIVATE_CANARY/);
   assert.ok(/Product price/i.test(html),'T013_PRICE_FINDING_MISSING');
   assert.ok(html.includes('Approved original browser evidence'),'T013_REPORT_EVIDENCE_LABEL');
   assert.ok(html.includes('Not observed'),'T013_UNOBSERVED_VALUE_MISSING');
   assert.ok(/data:image\/png;base64,/.test(html),'T013_CAPTURE_MISSING');
   const pdf=path.join(staged.directory,'premium-en.pdf');
   const text=execFileSync('pdftotext',[pdf,'-'],{encoding:'utf8'});
   assert.match(text,/Product price/i);assert.match(text,/Not observed/);
   const images=execFileSync('pdfimages',['-list',pdf],{encoding:'utf8'});
   assert.ok(images.split('\n').filter(l=>/^\s*\d+\s+\d+\s+image/.test(l)).length>=1);
  }
  assert.ok(shop.hits.every(h=>['GET','HEAD'].includes(h.method)));
 }
 assert.throws(()=>runEcjaCase('ECJA-T014',{}),/RUNNER_UNAVAILABLE/);
 const plan=planEcja({adapter:'Shopify',capabilities:[],selectors:{}},'chromium');
 assert.equal(plan.cases.find(c=>c.id==='ECJA-T013').runner.runnerId,'ecja-t013-fixture');
 assert.equal(plan.coverage.counts.blocked,121,'planning does not certify execution');
});
