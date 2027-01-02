import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { validateStackScenario } from './stack-spec.mjs';
import { observation,summarize } from './results.mjs';

const fields=['id','owner','amountCents','status'];
function record(x){
  if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).sort().join(',')!=='amountCents,id,owner,status'||
    !['id','owner','status'].every(k=>typeof x[k]==='string'&&/^[a-z0-9_-]{1,48}$/.test(x[k]))||
    !Number.isSafeInteger(x.amountCents)||x.amountCents<0)throw Error('UQA_STACK_RECORD');
  return Object.fromEntries(fields.map(k=>[k,x[k]]));
}
function htmlRecord(html){
  // The owned fixture renders one output element per field.
  const values={};
  for(const field of fields){
    const re=new RegExp('<output data-field="'+field+'">([a-z0-9_-]+)</output>','g');
    const matches=[...html.matchAll(re)];
    if(matches.length!==1)throw Error('UQA_STACK_HTML');
    values[field]=field==='amountCents'?Number(matches[0][1]):matches[0][1];
  }
  return record(values);
}
export async function executeLocalStack({plan,grant,run,transport,isStopped=()=>false}){
  identifier(run);if(grant.environment!=='fixture'||typeof transport?.fetch!=='function')
    throw Error('UQA_STACK_TRANSPORT');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='full-stack'))throw Error('UQA_STACK_DRIVER');
  const results=[],evidence=[];
  const admit=path=>{if(isStopped())throw Error('UQA_STOPPED');
    return assertAdmission(plan,grant,{url:grant.origin+path,action:'read'});};
  async function read(path,type){
    admit(path);const r=await transport.fetch(grant.origin+path,{method:'GET'});
    if(r.status!==200||!r.headers.get('content-type')?.toLowerCase().startsWith(type))throw Error('UQA_STACK_RESPONSE');
    const body=await r.text();if(Buffer.byteLength(body)>16384)throw Error('UQA_STACK_LIMIT');
    return type==='text/html'?htmlRecord(body):record(JSON.parse(body));
  }
  for(const c of plan.cases){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,expected:0,comparator:'equals'};
    if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
    const attempts=[];let failure=false;
    try{
      const s=c.scenario;validateStackScenario(s,grant.paths);
      for(let i=0;i<s.attempts;i++){
        const ui=await read(s.uiPath,'text/html'),api=await read(s.apiPath,'application/json'),
          data=await read(s.dataPath,'application/json');
        if([ui,api,data].some(r=>r.id!==s.recordId))throw Error('UQA_STACK_CORRELATION');
        const differences=[];
        for(const [layer,r] of [['ui',ui],['api',api]])for(const field of fields)
          if(r[field]!==data[field])differences.push({layer,field});
        attempts.push({index:i,uiDigest:digest(ui),apiDigest:digest(api),dataDigest:digest(data),differences});
        if(!differences.length)break;
        if(i+1<s.attempts&&s.delayMs)await new Promise(r=>setTimeout(r,s.delayMs));
      }
    }catch{failure=true;}
    const receipt={planDigest:plan.digest,caseId:c.id,attempts,complete:!failure};
    const id='ev-'+digest(receipt);evidence.push({...receipt,id});
    if(failure)results.push(observation({...base,state:'inconclusive',reason:'layer_unavailable',evidence:[id]}));
    else results.push(observation({...base,actual:attempts.at(-1).differences.length,evidence:[id]}));
  }
  return freeze({results,evidence,summary:summarize(results),
    limitations:['Local HTML source, JSON API and SQLite projection only; no rendered browser or live database.']});
}
