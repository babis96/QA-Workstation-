import test from 'node:test';
import assert from 'node:assert/strict';
import {planLocalEcjaCoverage,runLocalEcjaCoverage} from '../lib/ecja-local-coverage.mjs';

test('local coverage enumerates all 121 cases and preserves unsupported blockers',()=>{
 const plan=planLocalEcjaCoverage();
 assert.equal(plan.cases.length,121);
 assert.equal(new Set(plan.cases.map(c=>c.id)).size,121);
 assert.equal(plan.cases.filter(c=>c.runner==='owned-checkout').length,12);
 assert.equal(plan.cases.filter(c=>c.runner==='owned-financial').length,18);
  assert.equal(plan.cases.filter(c=>c.runner==='owned-storefront').length,41);
  assert.equal(plan.cases.filter(c=>c.runner==='owned-boundary').length,14);
  assert.equal(plan.cases.filter(c=>c.runner==='owned-payment').length,6);
 assert.ok(plan.cases.filter(c=>!c.runner).every(c=>c.planReason));
 assert.throws(()=>planLocalEcjaCoverage({ids:['ECJA-T122']}));
 assert.throws(()=>planLocalEcjaCoverage({url:'https://example.invalid'}));
});

test('local coverage retains blocked cases and partial browser evidence',{timeout:120000},async()=>{
 const result=await runLocalEcjaCoverage({ids:['ECJA-T027','ECJA-T049','ECJA-T017'],engines:['chromium']});
 assert.equal(result.complete,false);
 assert.equal(result.independentlyCertified,false);
 assert.equal(result.releaseAuthorized,false);
 assert.deepEqual(result.rows.map(r=>r.status),['blocked','blocked','blocked']);
 assert.equal(result.rows[0].projects[0].status,'observed');
 assert.equal(result.rows[0].projects[0].evidence.cleanupVerified,true);
 assert.equal(result.rows[1].projects[0].status,'observed');
 assert.equal(result.rows[2].reason,'NO_OWNED_LOCAL_RUNNER');
});
