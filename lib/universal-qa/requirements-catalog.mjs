import { digest,freeze,identifier,snapshot } from './contracts.mjs';
const validId=s=>typeof s==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.-]{0,59}$/.test(s);
const text=s=>typeof s==='string'&&s.trim().length>0&&s.length<=1000;
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(',')===k;
export function requirementVersion(input,revision,author){
  if(!keys(input,'examples,id,outcome,release,risk')||!validId(input.id)||
    !Number.isSafeInteger(revision)||revision<1||revision>9999||
    !['critical','high','medium','low'].includes(input.risk)||!text(input.outcome)||
    !Array.isArray(input.examples)||!input.examples.length||input.examples.length>20||
    input.examples.some(e=>!keys(e,'given,then,when')||![e.given,e.when,e.then].every(text)))
    throw Error('UQA_REQUIREMENT');
  identifier(input.release);identifier(author);
  const body=snapshot({...input,revision,author,reference:input.id+'.r'+revision});
  return freeze({...body,digest:digest(body)});
}
export function verifyRequirement(v){
  if(!v||typeof v!=='object')throw Error('UQA_REQUIREMENT');
  const rebuilt=requirementVersion({id:v.id,release:v.release,risk:v.risk,outcome:v.outcome,examples:v.examples},
    v.revision,v.author);
  if(digest(v)!==digest(rebuilt))throw Error('UQA_REQUIREMENT_CHANGED');
  return rebuilt;
}
// Coverage is scoped to a release and build. Only reviewed reports can pass a gate.
export function requirementCoverage(requirements,versions,runs,{release,build}){
  identifier(release);identifier(build);
  const latest=new Map();
  for(const raw of requirements){
    const r=verifyRequirement(raw);if(r.release!==release)continue;
    if(!latest.has(r.id)||latest.get(r.id).revision<r.revision)latest.set(r.id,r);
  }
  const tests=new Map();
  for(const v of versions){
    if(v.state!=='approved')continue;
    if(!tests.has(v.id)||tests.get(v.id).revision<v.revision)tests.set(v.id,v);
  }
  const rows=[];
  for(const r of [...latest.values()].sort((a,b)=>a.id.localeCompare(b.id))){
    const linked=[...tests.values()].filter(v=>v.requirements.includes(r.reference));
    const checks=linked.map(v=>{
      const match=runs.find(run=>run.build===build&&run.source?.id===v.id&&
        run.source.revision===v.revision&&run.source.digest===v.digest);
      const status=!match?'NOT_RUN':!['approved','delivered'].includes(match.state)?'UNREVIEWED':
        match.verdict==='PASS'?'PASS':match.verdict||'INCONCLUSIVE';
      return {id:v.id,revision:v.revision,status,...(match?{run:match.id}:{})};
    });
    const status=!checks.length?'UNCOVERED':checks.every(x=>x.status==='PASS')?'PASS':
      checks.some(x=>x.status==='FAIL')?'FAIL':'INCOMPLETE';
    rows.push({reference:r.reference,risk:r.risk,outcome:r.outcome,status,checks});
  }
  return freeze({release,build,gate:rows.length&&rows.every(r=>r.status==='PASS')?'PASS':'BLOCKED',requirements:rows});
}
