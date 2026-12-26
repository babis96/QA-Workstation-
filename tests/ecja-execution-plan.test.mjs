import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog,planEcja} from '../lib/ecja-plan.mjs';
import {reviewEcjaExecution} from '../lib/ecja-execution-plan.mjs';
test('all 121 cases have an execution type and 21 legacy mappings are reviewed',()=>{
 const rows=reviewEcjaExecution(catalog);
 assert.equal(rows.length,121);
 assert.equal(rows.filter(r=>r.mapping).length,21);
 assert.equal(rows.filter(r=>!r.mapping).length,100);
 assert.ok(rows.every(r=>r.executionType&&r.blockedReason));
 for(const id of ['ECJA-T010','ECJA-T016','ECJA-T024']){
  const row=rows.find(r=>r.id===id);
  assert.equal(row.mapping.disposition,'specific-binding-required');
  assert.equal(row.blockedReason,'DEDICATED_BINDING_REQUIRED');
 }
 const plan=planEcja({adapter:'Shopify',capabilities:['product'],selectors:{product:'.product'}},'chromium');
 assert.equal(plan.cases.find(c=>c.id==='ECJA-T024').binding,null);
 assert.equal(plan.coverage.counts.blocked,121);
});
test('unknown scope and duplicate cases fail closed',()=>{
 const bad=structuredClone(catalog);bad[0].specifications[3][1]='UNKNOWN';
 assert.throws(()=>reviewEcjaExecution(bad),/SCOPE_UNKNOWN/);
 const duplicate=structuredClone(catalog);duplicate[1].id=duplicate[0].id;
 assert.throws(()=>reviewEcjaExecution(duplicate),/CATALOG_INVALID/);
});
