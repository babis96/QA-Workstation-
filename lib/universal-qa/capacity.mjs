import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { observation,summarize } from './results.mjs';

import { validateCapacity } from './capacity-spec.mjs';
export { validateCapacity } from './capacity-spec.mjs';
export function percentile(values,p){
  if(!Array.isArray(values)||!values.length||values.some(v=>!Number.isFinite(v)||v<0)||!(p>0&&p<=1))
    throw Error('UQA_CAPACITY_SAMPLES');
  const sorted=[...values].sort((a,b)=>a-b);
  return sorted[Math.ceil(p*sorted.length)-1];
}
async function consume(response){
  if(!response.body)return 0;
  const reader=response.body.getReader();let size=0;
  try{
    for(;;){const {done,value}=await reader.read();if(done)break;
      size+=value.byteLength;if(size>32768){await reader.cancel();throw Error('UQA_CAPACITY_BYTES');}}
    return size;
  }finally{reader.releaseLock();}
}
export async function executeLocalCapacity({plan,grant,run,isStopped=()=>false,transport=null}){
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='capacity'))throw Error('UQA_CAPACITY_DRIVER');
  const results=[],evidence=[];
  for(const c of plan.cases){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id};
    if(!c.executable){
      c.steps.forEach((s,step)=>results.push(observation({...base,step,expected:s.expected,comparator:s.compare,
        state:'blocked',reason:c.blockedReason})));continue;
    }
    const s=c.scenario;validateCapacity(s);
    const signal=AbortSignal.timeout(s.durationMs),started=performance.now();
    let errors=0,bytes=0,aborted=false;
    const phases={};
    for(const [phase,count] of [['warmup',s.warmup],['sample',s.requests]]){
      const latencies=[];let next=0;const phaseStart=performance.now();
      async function worker(){
        while(next<count&&!aborted){
          if(isStopped()||signal.aborted||bytes>=1_000_000||errors>=s.abortAfterErrors){aborted=true;break;}
          next++;
          const url=grant.origin+c.path;
          assertAdmission(plan,grant,{url,action:'read'});
          const start=performance.now();
          try{
            const timeout=AbortSignal.any([signal,AbortSignal.timeout(s.timeoutMs)]);
            const response=await (transport?transport.fetch:fetch)(url,{method:'GET',redirect:'manual',signal:timeout,
              ...(transport?{parallel:true}:{})});
            if(response.status<200||response.status>=300){await response.body?.cancel();throw Error('response');}
            bytes+=await consume(response);latencies.push(performance.now()-start);
          }catch{errors++;if(errors>=s.abortAfterErrors)aborted=true;}
        }
      }
      await Promise.all(Array.from({length:Math.min(count,s.concurrency)},worker));
      const elapsed=performance.now()-phaseStart;
      phases[phase]={requested:count,attempted:next,completed:latencies.length,elapsedMs:elapsed,
        p50Ms:latencies.length?percentile(latencies,.5):null,p95Ms:latencies.length?percentile(latencies,.95):null,
        p99Ms:latencies.length?percentile(latencies,.99):null,
        throughput:elapsed>0?latencies.length*1000/elapsed:null};
      if(aborted)break;
    }
    if(isStopped()||signal.aborted||bytes>=1_000_000)aborted=true;
    const receipt={planDigest:plan.digest,caseId:c.id,phases,errors,bytes,aborted,elapsedMs:performance.now()-started};
    const id='ev-'+digest(receipt);evidence.push({...receipt,id});
    const sample=phases.sample,actual={p50Ms:sample?.p50Ms,p95Ms:sample?.p95Ms,p99Ms:sample?.p99Ms,
      throughput:sample?.throughput,errorRatio:errors/(s.warmup+s.requests)};
    for(const [step,check] of c.steps.entries()){
      const common={...base,step,expected:check.expected,comparator:check.compare,evidence:[id]};
      if(aborted||!sample||sample.attempted!==s.requests||!Number.isFinite(actual[check.target]))
        results.push(observation({...common,state:'inconclusive',reason:'capacity_incomplete'}));
      else results.push(observation({...common,actual:actual[check.target]}));
    }
  }
  return freeze({results,evidence,summary:summarize(results),limitations:['Bounded local GET sample; not production capacity.']});
}
