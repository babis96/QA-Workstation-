import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import storeModule from '../lib/qbe-store.cjs';
import queueModule from '../lib/qbe-tenant-queue.cjs';
import {renderPremium} from '../dashboard/premium-report.mjs';

test('tenant queue bounds retries and never repeats an uncertain operation', t => {
  const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-engineering-queue-'));
  const file=path.join(dir,'state.sqlite'), store=storeModule.openStore(file);
  const queue=queueModule.openTenantQueue(store,file,{requests:100,bytes:100000,active:2,perTenant:1});
  t.after(()=>{queue.close();store.close();fs.rmSync(dir,{recursive:true,force:true});});
  const scope={tenantId:'tenant_a',orderId:'order_a',jobId:'job_a'};
  const request={digest:'a'.repeat(64),requests:1,bytes:20,costCents:0,freeVerified:true,maxAttempts:2,due:1000};
  assert.equal(queue.enqueue(scope,request),true);
  assert.equal(queue.enqueue(scope,request),false);
  assert.throws(()=>queue.enqueue(scope,{...request,digest:'b'.repeat(64)}),/COLLISION/);
  const first=queue.claim(scope,1000); assert.equal(first.attempt,1);
  assert.equal(queue.finish(scope,first.token,'retryable',{safeToRetry:true,now:1000}),'retry');
  assert.equal(queue.claim(scope,1999),null);
  const second=queue.claim(scope,2000); assert.equal(second.attempt,2);
  assert.throws(()=>queue.finish(scope,first.token,'success'),/LEASE_INVALID/);
  assert.equal(queue.finish(scope,second.token,'retryable',{safeToRetry:true,now:2000}),'uncertain');
  assert.equal(queue.claim(scope,9999),null);
  const other={...scope,jobId:'job_b'};
  queue.enqueue(other,request);
  const lease=queue.claim(other,1000);
  assert.equal(queue.finish(other,lease.token,'uncertain',{safeToRetry:true,now:1000}),'uncertain');
  assert.equal(queue.claim(other,9999),null);
});

test('premium report handles empty and large synthetic finding sets without inventing evidence', t => {
  for (const lang of ['en','el']) for (const size of [0,1,10,50]) {
    const findings=Array.from({length:size},(_,i)=>({
      kind:'automated',title:'Finding '+i,steps:'Inspect /'+('long-path-'.repeat(20))+i,
      context:'chromium',expected:'Expected',actual:'Observed',impact:'Unassessed',
      evidenceApproved:false,sourceLanguage:i%2?'en':'el',
      ...(i%2?{}:{translations:{el:{title:'Εύρημα '+i,steps:'Έλεγχος',context:'Chromium',
        expected:'Αναμενόμενο',actual:'Παρατήρηση',impact:'Χωρίς εκτίμηση'}}})
    }));
    const runKey='a'.repeat(64), client='Synthetic';
    const coverage=Array.from({length:size},(_,i)=>({identity:'case-'+i,name:'case-'+i,site:client,
      scope:{id:'case-'+i},project:i%2?'firefox':'chromium',status:'unexpected',attempts:1}));
    const input={client,synthetic:true,runKey,observedFindings:findings,
      failures:coverage.map(c=>({identity:c.identity,status:c.status,error:'Synthetic failure'})),manual:[],coverage,history:[{runKey,t:'2026-12-26T12:00:00Z',
      passed:0,failed:size,skipped:0,flaky:0}]};
    const start=performance.now();
    const html=renderPremium(input,lang);
    t.diagnostic(JSON.stringify({lang,findings:size,inputBytes:Buffer.byteLength(JSON.stringify(input)),
      outputBytes:Buffer.byteLength(html),renderMs:Math.round((performance.now()-start)*100)/100}));
    assert.ok(html.includes('data-design-lock="canva-v4"'));
    for(let i=0;i<size;i++) assert.ok(html.includes(lang==='el'&&i%2===0?'Εύρημα '+i:'Finding '+i));
    assert.doesNotMatch(html,/<img\b/i);
    assert.doesNotMatch(html,/EVIDENCE IMAGE SLOT/);
  }
});
