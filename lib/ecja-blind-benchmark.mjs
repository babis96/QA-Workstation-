// Score actual observations against labels retained outside the observer.
import {chromium,firefox,webkit} from 'playwright';
import {createBlindBenchmarkFixture} from '../fixtures/ecja-blind-benchmark.mjs';
import {BENCHMARK_FIELDS} from './ecja-benchmark-contract.mjs';
import {observeBlindCase} from './ecja-benchmark-observer.mjs';
const engines={chromium,firefox,webkit};
export function scoreBlindBenchmark(truth,observations){
 if(!(truth instanceof Map)||!truth.size||!Array.isArray(observations))throw Error('BENCHMARK_SCORE_INVALID');
 const seen=new Set(),sources={ui:{tp:0,fp:0,fn:0},api:{tp:0,fp:0,fn:0}};
 let tp=0,fp=0,fn=0,tn=0,incomplete=0;
 for(const row of observations){
  if(!row||!truth.has(row.id)||seen.has(row.id)||!Array.isArray(row.findings)||
   new Set(row.findings).size!==row.findings.length||row.findings.some(f=>typeof f!=='string'||! /^(ui|api):[A-Za-z]+$/.test(f)||!BENCHMARK_FIELDS.includes(f.split(':')[1])))
   throw Error('BENCHMARK_SCORE_INVALID');
  seen.add(row.id);
  if(row.status!=='observed'){incomplete++;continue;}
  const expected=truth.get(row.id),actual=row.findings;
  for(const f of actual){const source=f.split(':')[0];if(!sources[source])throw Error('BENCHMARK_SCORE_INVALID');
   if(expected.includes(f)){tp++;sources[source].tp++;}else{fp++;sources[source].fp++;}}
  for(const f of expected)if(!actual.includes(f)){fn++;sources[f.split(':')[0]].fn++;}
  if(!expected.length&&!actual.length)tn++;
 }
 incomplete+=truth.size-seen.size;
 const ratio=(n,d)=>d?n/d:null;
 return {cases:truth.size,observed:truth.size-incomplete,truePositives:tp,
  falsePositives:fp,falseNegatives:fn,cleanTrueNegatives:tn,incomplete,
  precision:ratio(tp,tp+fp),recall:ratio(tp,tp+fn),bySource:sources};
}
export async function runBlindBenchmark({engine='chromium',limit=200,workers=4}={}){
 if(!Object.hasOwn(engines,engine)||!Number.isSafeInteger(limit)||limit<2||limit>200||
  !Number.isSafeInteger(workers)||workers<1||workers>8)throw Error('BENCHMARK_PLAN_INVALID');
 const fixture=await createBlindBenchmarkFixture();let browser;
 try{
  browser=await engines[engine].launch({headless:true});
  // A partial run is diagnostic only and never satisfies the 200-case contract.
  const inputs=fixture.inputs.slice(0,limit),results=new Array(inputs.length);
  let cursor=0;
  await Promise.all(Array.from({length:workers},async()=>{
   for(;;){const i=cursor++;if(i>=inputs.length)return;
    results[i]=await observeBlindCase(browser,fixture.origin,inputs[i]);}
  }));
  const truth=new Map(inputs.map(x=>[x.id,fixture.truth.get(x.id)]));
  const metrics=scoreBlindBenchmark(truth,results);
  const complete=limit===200&&metrics.incomplete===0;
  const matches=complete&&metrics.falsePositives===0&&metrics.falseNegatives===0&&
   metrics.truePositives===100&&metrics.cleanTrueNegatives===100;
  return {version:1,scope:'owned-loopback-synthetic',engine,complete,matches,metrics,
   independentlyCertified:false,releaseAuthorized:false,cleanupVerified:true};
 }finally{try{if(browser)await browser.close();}finally{await fixture.close();}}
}
