import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildFirstClientTrace,validateTraceIndex,executedTraceNames} from '../lib/first-client-trace.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
function indexes(){
 return {trace:read('config/product-traceability.json'),implementation:read('config/product-implementation-trace.json'),
  reuse:read('config/product-ecja-reuse.json'),crosswalk:read('config/product-legacy-crosswalk.json'),
  bindings:[...read('config/product-executed-test-evidence.json').rows,...read('config/product-supplemental-test-evidence.json').rows],
  mandatory:read('config/product-mandatory-gates.json')};
}
test('first-client trace preserves every source ID and never certifies static links',()=>{
 const r=buildFirstClientTrace();
 assert.deepEqual([r.counts.requirements,r.counts.cases,r.counts.fixes,r.counts.packages],[200,121,92,53]);
 assert.ok(r.requirements.every(x=>x.certified===false&&x.acceptance.every(a=>a.disposition==='SEMANTIC_REVIEW_REQUIRED')));
 assert.ok(r.cases.every(x=>x.disposition==='EXECUTION_AND_REVIEW_REQUIRED'));
 assert.equal(r.counts.requirementsWithBindings,106);
});
test('duplicate IDs, unknown links and duplicate candidate bindings are rejected',()=>{
 for(const change of [
  x=>x.trace.requirements[1].id=x.trace.requirements[0].id,
  x=>x.reuse.cases[1].id=x.reuse.cases[0].id,
  x=>x.crosswalk.fixes[0].relatedRequirements.push('QBE-999'),
  x=>x.bindings.push(x.bindings[0]),
  x=>x.mandatory.suites[0].requiredNames.push(x.mandatory.suites[0].requiredNames[0])
 ]){
  const x=indexes();change(x);assert.throws(()=>validateTraceIndex(x));
 }
});
test('missing or partial independent anchors cannot create executed evidence',()=>{
 assert.equal(executedTraceNames(process.cwd(),{}).size,0);
 assert.throws(()=>executedTraceNames(process.cwd(),{PRODUCT_RECEIPT_SHA:'0'.repeat(64)}),/TRUST_ANCHORS_REQUIRED/);
});
