import {assertClientArtifactText} from './client-artifact-privacy.mjs';

const decisions=new Set(['GO','NO-GO','INCOMPLETE']);
const statuses=new Set(['PASS','FAIL','SKIP_ENV']);
const gateNames=new Map([
 ['TB-OPS','ops'],['TB-036','contracts'],['TB-037','fault-injection'],['TB-SEC','secrets'],
 ['TB-039','trust-snapshot'],['TB-040','api-contracts'],['TB-041','playwright-smoke'],
 ['TB-042','a11y-audit'],['TB-043','perf-budget'],['TB-044','visual-diff'],['TB-045','ai-eval-gate']
]);
const count=v=>Number.isSafeInteger(v)&&v>=0&&v<=1000000;
const commit=v=>typeof v==='string'&&/^(?:[a-f0-9]{7,40}|unknown)$/.test(v);
function timestamp(v){
 if(typeof v!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(v))return false;
 try{return new Date(v).toISOString()===v;}catch{return false;}
}
const exact=(value,keys)=>value&&typeof value==='object'&&!Array.isArray(value)&&
 Object.keys(value).sort().join(',')===[...keys].sort().join(',');

export function formatClientHandoff(payload){
 if(!exact(payload,['generatedAt','commit','verdict','secretsStatus','pipelineStatus','readiness','counts'])||
  !timestamp(payload.generatedAt)||!commit(payload.commit)||!decisions.has(payload.verdict)||
  !['PASS','FAIL'].includes(payload.secretsStatus)||!decisions.has(payload.pipelineStatus)||
  !decisions.has(payload.readiness)||!exact(payload.counts,['total','passed','skipped','failed'])||
  !Object.values(payload.counts).every(count)||
  payload.counts.total!==payload.counts.passed+payload.counts.skipped+payload.counts.failed||
  (payload.verdict==='GO'&&(payload.secretsStatus!=='PASS'||payload.pipelineStatus!=='GO'||
   payload.readiness!=='GO'||!payload.counts.passed||payload.counts.failed)))
  throw Error('HANDOFF_REVIEW_REQUIRED');
 const c=payload.counts;
 const text=['# QA Workstation — Client Handoff Summary','',
  '- **Commit:** `'+payload.commit+'`','- **Generated:** '+payload.generatedAt,
  '- **Release Verdict:** **'+payload.verdict+'**','- **Secrets Guard:** '+payload.secretsStatus,
  '- **Readiness Gate:** '+payload.readiness,
  '- **Pipeline Counts:** '+c.passed+' PASS / '+c.skipped+' SKIP_ENV / '+c.failed+' FAIL','',
  '## Scope & Caveats','',
  '- Skipped gates require separate authorization.',
  '- Live access requires an independently approved scope and a supported adapter.',''].join('\n');
 assertClientArtifactText(text);
 return text;
}

// The control panel only receives fields with a closed vocabulary. In
// particular, raw logs, artifact names and free text never enter the response.
function projectPipeline(p){
 if(!p||!Array.isArray(p.gates)||p.gates.length>gateNames.size||!decisions.has(p.overallStatus))return null;
 const seen=new Set(),gates=[];
 for(const g of p.gates){
  if(!g||!gateNames.has(g.id)||seen.has(g.id)||!statuses.has(g.status)||!count(g.durationMs))return null;
  seen.add(g.id);
  gates.push({id:g.id,name:gateNames.get(g.id),status:g.status,
   mode:['TB-OPS','TB-036','TB-037','TB-SEC','TB-039'].includes(g.id)?'local-check':'separate-authorization',
   durationMs:g.durationMs,artifacts:[],reason:g.status==='FAIL'?'LOCAL_CHECK_FAILED':
    g.status==='SKIP_ENV'?'Separate scoped authorization required':''});
 }
 const counts={total:gates.length,passed:gates.filter(g=>g.status==='PASS').length,
  skipped:gates.filter(g=>g.status==='SKIP_ENV').length,failed:gates.filter(g=>g.status==='FAIL').length};
 if(Object.keys(counts).some(k=>p[k]!==counts[k]))return null;
 if(p.overallStatus==='GO'&&(!counts.passed||counts.skipped||counts.failed))return null;
 if(counts.failed&&p.overallStatus!=='NO-GO')return null;
 return {...counts,overallStatus:p.overallStatus,gates};
}

export function projectControlPanelState(input){
 const pipeline=projectPipeline(input?.pipeline);
 let handoff=null,handoffMd='',handoffReviewRequired=!!(input?.handoff||input?.handoffMd);
 try{
  const canonical=formatClientHandoff(input?.handoff);
  if(typeof input.handoffMd==='string'&&input.handoffMd===canonical){
   const h=input.handoff;
   handoff={generatedAt:h.generatedAt,commit:h.commit,verdict:h.verdict,secretsStatus:h.secretsStatus,
    pipelineStatus:h.pipelineStatus,readiness:h.readiness,counts:{...h.counts}};
   handoffMd=canonical;handoffReviewRequired=false;
  }
 }catch{}
 const staging=input?.staging?.gate==='TB-053-staging-check'&&decisions.has(input.staging.overallStatus)
  ?{gate:'TB-053-staging-check',overallStatus:input.staging.overallStatus}:null;
 return {commit:commit(input?.commit)?input.commit:'unknown',
  timestamp:timestamp(input?.timestamp)?input.timestamp:null,pipeline,staging,handoff,handoffMd,handoffReviewRequired};
}
