import { digest,freeze,snapshot } from './contracts.mjs';
import { observation,summarize } from './results.mjs';

// Conservative structured redaction. Human review remains necessary for free text.
export function redact(value,depth=0){
  if(depth>12)return '[depth limited]';
  if(value===null||typeof value==='boolean'||typeof value==='number')return value;
  if(typeof value==='string')return value
    .replace(/\bBearer\s+[A-Za-z0-9._~+\/-]+=*/gi,'Bearer [redacted]')
    .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,'[redacted-token]')
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[redacted-email]')
    .replace(/(https?:\/\/)[^\s/@]+@/gi,'$1[redacted]@')
    .replace(/(https?:\/\/[^\s?#]+)\?[^\s#]*/gi,'$1?[redacted]')
    .replace(/\b(password|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*[^\s,;]+/gi,'$1=[redacted]')
    .slice(0,4096);
  if(Array.isArray(value))return value.slice(0,200).map(x=>redact(x,depth+1));
  if(value&&typeof value==='object'){
    const out={};
    for(const [key,v] of Object.entries(value).slice(0,200)){
      if(['__proto__','prototype','constructor'].includes(key))continue;
      out[key]=/password|secret|credential|authorization|cookie|token|api.?key|email|phone/i.test(key)
        ?'[redacted]':redact(v,depth+1);
    }
    return out;
  }
  throw Error('UQA_REDACTION_TYPE');
}
export function collectEvidence(output){
  const found=new Map();
  function add(id,body){
    if(typeof id!=='string'||!/^ev-[a-f0-9]{64}$/.test(id)||id!=='ev-'+digest(body))
      throw Error('UQA_EVIDENCE_CHANGED');
    if(found.has(id)&&digest(found.get(id))!==digest(body))throw Error('UQA_EVIDENCE_COLLISION');
    found.set(id,body);
  }
  for(const entry of output.evidence||[]){
    const {id,...body}=entry;add(id,body);
  }
  for(const entry of output.inspection?.records||[]){
    if(!entry.digest)continue;
    const {digest:hash,...body}=entry;add('ev-'+hash,body);
  }
  for(const result of output.results||[])for(const id of result.evidence)
    if(!found.has(id))throw Error('UQA_EVIDENCE_MISSING');
  return found;
}

// Validate every planned step and its original comparator before storing a report.
export function buildReport({plan,run,output}){
  if(!output||!Array.isArray(output.results)||output.results.length>500)throw Error('UQA_REPORT_RESULTS');
  const summary=summarize(output.results),sources=collectEvidence(output);
  const expected=new Map();
  for(const c of plan.cases)for(const [i,s] of c.steps.entries())expected.set(c.id+'/'+i,{c,s});
  if(expected.size!==output.results.length)throw Error('UQA_REPORT_COVERAGE');
  const rows=[];
  for(const r of output.results){
    const ref=expected.get(r.caseId+'/'+r.step);
    if(!ref||r.tenant!==plan.grant.tenant||r.project!==plan.grant.project||r.run!==run||
      r.comparator!==ref.s.compare||digest(r.expected)!==digest(ref.s.expected))throw Error('UQA_REPORT_SCOPE');
    const rebuilt=observation(r);
    if(rebuilt.digest!==r.digest)throw Error('UQA_REPORT_CHANGED');
    expected.delete(r.caseId+'/'+r.step);
    const binding={capability:ref.c.capability,path:ref.c.path,action:ref.s.action,target:ref.s.target,
      comparator:ref.s.compare,expected:ref.s.expected,input:ref.s.input??null,scenario:ref.c.scenario??null,
      matrix:plan.matrix,...(ref.c.studioSource?{studioSource:ref.c.studioSource}:{})};
    rows.push({caseId:r.caseId,step:r.step,capability:ref.c.capability,action:ref.s.action,target:ref.s.target,
      path:ref.c.path,...(ref.c.studioSource?{studioSource:ref.c.studioSource}:{}),expectationDigest:digest(binding),verdict:r.verdict,state:r.state,reason:redact(r.reason),
      expected:redact(r.expected),actual:redact(r.actual),evidence:r.evidence,sourceDigest:r.digest});
  }
  const changes=plan.cases.some(c=>c.executable&&(['workflow','events','business-rules','data-integrity','account','roles'].includes(c.capability)||
    c.steps.some(s=>['submit','update','delete'].includes(s.action))));
  const clean=output.cleanup?output.cleanup.state==='clean'&&output.cleanup.remaining===0:!changes;
  const report={schema:1,tenant:plan.grant.tenant,project:plan.grant.project,run,planDigest:plan.digest,
    build:plan.grant.build,profile:plan.profile.kind,environment:plan.grant.environment,
    targetDigest:digest(plan.grant.origin),summary,results:rows,
    cleanup:clean?'clean':'unconfirmed',limitations:[plan.grant.environment==='fixture'?
      'Synthetic fixture only; no live customer environment was tested.':'Authorized staging read-only scope; no production testing.',
      ...redact(output.limitations||[])]};
  const artifacts=[...sources].map(([id,body])=>{
    const content=redact(body);
    return {id,sourceDigest:id.slice(3),content,contentDigest:digest(content)};
  });
  return freeze({report,reportDigest:digest(report),artifacts,clean});
}
