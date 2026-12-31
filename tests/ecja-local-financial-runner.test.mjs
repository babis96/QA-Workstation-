import test from 'node:test';
import assert from 'node:assert/strict';
import {runLocalFinancialCoverage} from '../lib/ecja-local-financial-runner.mjs';

test('local financial plan rejects external targets, unknown and duplicate cases',async()=>{
 for(const input of [
  {ids:['ECJA-T049'],url:'https://example.invalid'},
  {ids:['ECJA-T048']},{ids:['ECJA-T049','ECJA-T049']},
  {ids:['ECJA-T049'],engines:['unknown']},
  {ids:['ECJA-T049'],viewport:{width:1,height:1}}
 ])await assert.rejects(runLocalFinancialCoverage(input));
});

test('financial runner observes each variant without certifying a partial browser matrix',{timeout:120000},async()=>{
 const result=await runLocalFinancialCoverage({ids:['ECJA-T049','ECJA-T055'],engines:['chromium']});
 assert.equal(result.scope,'local-synthetic-financial-only');
 assert.equal(result.complete,false);
 assert.equal(result.independentlyCertified,false);
 assert.equal(result.releaseAuthorized,false);
 assert.deepEqual(result.rows.map(r=>[r.id,r.variants]),[['ECJA-T049',1],['ECJA-T055',2]]);
 for(const row of result.rows){
  assert.equal(row.projects.length,1);
  const p=row.projects[0];
  assert.equal(p.status,'observed',JSON.stringify(p));
  assert.equal(p.observations.length,row.variants);
  assert.deepEqual(p.observations.map(r=>r.record.variantIndex),Array.from({length:row.variants},(_,i)=>i));
  assert.ok(p.observations.every(r=>r.record.caseId===row.id&&r.record.engine==='chromium'));
 }
});

test('all fixed financial contracts produce scoped Chromium observations',{timeout:300000},async t=>{
 const ids=Array.from({length:18},(_,i)=>'ECJA-T'+String(i+49).padStart(3,'0'));
 const result=await runLocalFinancialCoverage({ids,engines:['chromium']});
 assert.equal(result.complete,false);
 for(const row of result.rows)await t.test(row.id+' synthetic financial contract',()=>{
  const project=row.projects[0];
  assert.equal(project.status,'observed',JSON.stringify(project));
  assert.equal(project.observations.length,row.variants);
  assert.ok(project.observations.every(r=>r.record.caseId===row.id&&
   r.record.engine==='chromium'&&r.record.kind==='local-financial-browser-observation'));
 });
});
