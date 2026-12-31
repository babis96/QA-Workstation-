import test from 'node:test';
import assert from 'node:assert/strict';
import {runLocalEcjaCoverage} from '../lib/ecja-local-coverage.mjs';
import {buildLocalEcjaLedger,verifyLocalEcjaLedger} from '../lib/ecja-local-ledger.mjs';
test('local evidence binds scope, source, case outcomes, counts and limitations',async()=>{
 const plan={ids:['ECJA-T106','ECJA-T077'],engines:['chromium']};
 const input={tenantId:'tenant',orderId:'order',runId:'run',sourceCommit:'a'.repeat(40),
  ruleDigest:'b'.repeat(64),storeBuild:'c'.repeat(64),plan};
 const old=process.env.ECJA_VISUAL_BASELINE_DIRECTORY;
 delete process.env.ECJA_VISUAL_BASELINE_DIRECTORY;
 let report;try{report=await runLocalEcjaCoverage(plan);}finally{
  if(old!==undefined)process.env.ECJA_VISUAL_BASELINE_DIRECTORY=old;
 }
 const ledger=buildLocalEcjaLedger(report,input);
 assert.deepEqual(ledger.counts,{planned:2,observedLocal:1,blocked:1,failed:0});
 assert.equal(ledger.independentlyCertified,false);assert.equal(ledger.releaseAuthorized,false);
 assert.deepEqual(verifyLocalEcjaLedger(ledger,report,input),ledger);
 assert.throws(()=>verifyLocalEcjaLedger({...ledger,counts:{...ledger.counts,blocked:0}},report,input),/LEDGER_INTEGRITY_MISMATCH/);
 assert.throws(()=>verifyLocalEcjaLedger(ledger,report,{...input,runId:'other'}),/LEDGER_INTEGRITY_MISMATCH/);
 assert.throws(()=>buildLocalEcjaLedger({...report,complete:true},input),/LEDGER_COUNT_MISMATCH/);
 const changed=structuredClone(report);changed.rows[0].evidence.sha256='f'.repeat(64);
 assert.throws(()=>verifyLocalEcjaLedger(ledger,changed,input),/LEDGER_INTEGRITY_MISMATCH/);
 const forged=structuredClone(report);forged.rows[1].status='observed-local';
 assert.throws(()=>buildLocalEcjaLedger(forged,input),/LEDGER_FALSE_OBSERVATION|LEDGER_EVIDENCE_MISSING/);
});
