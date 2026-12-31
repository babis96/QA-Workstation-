import test from 'node:test';
import assert from 'node:assert/strict';
import {createBlindBenchmarkFixture} from '../fixtures/ecja-blind-benchmark.mjs';
import {runBlindBenchmark,scoreBlindBenchmark} from '../lib/ecja-blind-benchmark.mjs';
test('blind fixture has 100 distinct mutations and 100 matched clean controls',async()=>{
 const f=await createBlindBenchmarkFixture();
 try{
  assert.equal(f.inputs.length,200);assert.equal(new Set(f.inputs.map(x=>x.id)).size,200);
  assert.equal([...f.truth.values()].filter(x=>x.length===1).length,100);
  assert.equal([...f.truth.values()].filter(x=>!x.length).length,100);
  assert.ok(f.inputs.every(x=>Object.keys(x).sort().join(',')==='expected,id'));
  const r=await fetch(f.origin+'/api/case/'+f.inputs[0].id);assert.equal(r.status,200);
  assert.equal((await fetch(f.origin+'/api/case/missing')).status,404);
 }finally{await f.close();}
});
test('blind scoring counts false positives, false negatives and incomplete observations',()=>{
 const truth=new Map([['a',['ui:totalMinor']],['b',[]],['c',['api:stock']],['d',[]]]);
 const m=scoreBlindBenchmark(truth,[{id:'a',status:'observed',findings:[]},
  {id:'b',status:'observed',findings:['api:stock']},{id:'c',status:'observed',findings:['api:stock']},
  {id:'d',status:'incomplete',findings:[]}]);
 assert.equal(m.truePositives,1);assert.equal(m.falsePositives,1);assert.equal(m.falseNegatives,1);
 assert.equal(m.incomplete,1);assert.equal(m.precision,.5);assert.equal(m.recall,.5);
 assert.throws(()=>scoreBlindBenchmark(truth,[{id:'a',status:'observed',findings:[]},{id:'a',status:'observed',findings:[]}]));
});
test('owned blind observations cannot certify a partial run', {timeout:120000},async()=>{
 const r=await runBlindBenchmark({limit:12,workers:3});
 assert.equal(r.metrics.incomplete,0);assert.equal(r.metrics.falsePositives,0);
 assert.equal(r.metrics.falseNegatives,0);assert.equal(r.complete,false);
 assert.equal(r.releaseAuthorized,false);assert.equal(r.independentlyCertified,false);
 await assert.rejects(runBlindBenchmark({engine:'external'}),/BENCHMARK_PLAN_INVALID/);
});
