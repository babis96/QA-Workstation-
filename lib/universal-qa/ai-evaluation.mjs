import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { validateAiScenario } from './ai-spec.mjs';
import { validateShape } from './api.mjs';
import { observation,summarize } from './results.mjs';

function json(text){try{return {ok:true,value:JSON.parse(text)};}catch{return {ok:false};}}
function scoreRule(rule,example,output){
  if(rule.factual&&example.referenceId===null)return 'unscored';
  if(rule.kind==='equals')return output===rule.value?'pass':'fail';
  if(rule.kind==='contains')return output.includes(rule.value)?'pass':'fail';
  if(rule.kind==='abstain')return output.trim()===rule.value.trim()?'pass':'fail';
  const parsed=json(output);
  if(!parsed.ok)return 'fail';
  if(rule.kind==='json-schema')return validateShape(parsed.value,rule.value).valid?'pass':'fail';
  if(rule.kind==='citations'){
    const c=parsed.value?.citations;
    return Array.isArray(c)&&c.length>0&&new Set(c).size===c.length&&
      c.every(id=>typeof id==='string'&&example.sourceIds.includes(id))?'pass':'fail';
  }
  throw Error('UQA_AI_RULE');
}
const percentile=(a,p)=>a.length?a[Math.max(0,Math.ceil(p*a.length)-1)]:null;
function metrics(rows){
  const n=rows.length,counts={pass:0,fail:0,unscored:0};
  for(const r of rows)counts[r.outcome]++;
  const scored=counts.pass+counts.fail,rate=scored?counts.pass/scored:null;
  const times=rows.map(r=>r.latencyMs).filter(v=>v!==null).sort((a,b)=>a-b);
  const knownCost=rows.every(r=>r.costCents!==null);
  return {trials:n,counts,passRate:rate,variance:rate===null?null:rate*(1-rate),
    latencyMs:{known:times.length,p50:percentile(times,.5),p95:percentile(times,.95)},
    costCents:knownCost?rows.reduce((s,r)=>s+r.costCents,0):null};
}
// Scores supplied outputs deterministically. It never calls a model or executes tools.
export function evaluateAiScenario(s,checkStop=()=>false){
  validateAiScenario(s);
  const dataset=s.examples.map(({id,slice,referenceId,sourceIds,rules})=>({id,slice,referenceId,sourceIds,rules}));
  const traces=[];
  for(const x of s.examples)for(const t of x.trials){
    if(checkStop())throw Error('UQA_STOPPED');
    const rules=x.rules.map(r=>scoreRule(r,x,t.output));
    const outcome=rules.includes('fail')?'fail':rules.includes('unscored')?'unscored':'pass';
    traces.push({example:x.id,slice:x.slice,trial:t.id,outcome,rules,outputDigest:digest(t.output),
      latencyMs:t.latencyMs,costCents:t.costCents});
  }
  const slices=Object.fromEntries([...new Set(traces.map(t=>t.slice))].sort().map(slice=>
    [slice,metrics(traces.filter(t=>t.slice===slice))]));
  const examples=Object.fromEntries(s.examples.map(x=>[x.id,metrics(traces.filter(t=>t.example===x.id))]));
  return freeze({model:s.model,promptVersion:s.promptVersion,datasetVersion:s.datasetVersion,datasetDigest:digest(dataset),
    overall:metrics(traces),slices,examples,traces});
}
export function compareAiEvaluations(a,b){
  if(a.datasetDigest!==b.datasetDigest||Object.keys(a.examples).sort().join(',')!==Object.keys(b.examples).sort().join(','))
    throw Error('UQA_AI_INCOMPARABLE');
  const changes=Object.keys(a.slices).sort().map(slice=>{
    const x=a.slices[slice],y=b.slices[slice];
    return {slice,before:x,after:y,passRateChange:x.passRate===null||y.passRate===null?null:y.passRate-x.passRate};
  });
  return freeze({datasetDigest:a.datasetDigest,before:{model:a.model,promptVersion:a.promptVersion},
    after:{model:b.model,promptVersion:b.promptVersion},changes});
}
export function executeLocalAi({plan,grant,run,isStopped=()=>false}){
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='model-evaluation'))throw Error('UQA_AI_DRIVER_MISMATCH');
  const results=[],evidence=[];
  for(const c of plan.cases)for(const [step,s] of c.steps.entries()){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,comparator:s.compare};
    if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
    const check=()=>{if(isStopped())throw Error('UQA_STOPPED');
      assertAdmission(plan,grant,{url:grant.origin+c.path,action:s.action});return false;};
    check();
    const evaluation=evaluateAiScenario(c.scenario,check),receipt={planDigest:plan.digest,run,caseId:c.id,evaluation};
    const id='ev-'+digest(receipt);evidence.push({...receipt,id});
    const {fail,unscored}=evaluation.overall.counts;
    if(!fail&&unscored)results.push(observation({...base,state:'inconclusive',reason:'reference_missing',evidence:[id]}));
    else results.push(observation({...base,actual:fail,evidence:[id]}));
  }
  return freeze({results,evidence,summary:summarize(results),limitations:['supplied model outputs only',
    'deterministic rubric; reference and human review required']});
}
