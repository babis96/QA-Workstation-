import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read=async p=>readFile(new URL('../../'+p,import.meta.url),'utf8');

test('all planned IDs have traceable candidate sources and FIX references',async()=>{
  const [map,trace,fix,backlog]=await Promise.all([
    read('docs/universal-qa/reuse-map.json').then(JSON.parse),
    read('config/product-traceability.json').then(JSON.parse),
    read('config/product-checkpoints.json').then(JSON.parse),
    read('design/qa-workstation-2.0/BACKLOG.csv')
  ]);
  const sources=new Set(trace.requirements.map(r=>r.id)), checkpoints=new Set(fix.checkpoints.map(r=>r.id));
  const planned=new Set([...backlog.matchAll(/^"(UQA-\d+)"/gm)].map(m=>m[1]));
  assert.equal(map.items.length,93);assert.equal(planned.size,93);
  assert.equal(new Set(map.items.map(x=>x.id)).size,93);
  for(const item of map.items){
    assert.ok(planned.has(item.id),item.id);assert.equal(item.decision,'REVIEW_REQUIRED');
    assert.ok(item.candidateSources.length && item.candidateSources.every(s=>sources.has(s)),item.id);
    assert.ok(checkpoints.has(item.candidateFix),item.id);
  }
});
