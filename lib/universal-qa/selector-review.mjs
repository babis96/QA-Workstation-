import { digest,freeze,snapshot,identifier } from './contracts.mjs';
import { validateStudioScenario } from './studio-scenario.mjs';
import { verifyStudioVersion } from './studio-library.mjs';

const exact=(v,k)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k;
const text=(v,n)=>typeof v==='string'&&v.length>0&&v.length<=n;
const testId=v=>typeof v==='string'&&/^[a-z][a-z0-9_-]{0,63}$/.test(v);
function inventory(v){
  if(!exact(v,'build,elements')||!text(v.build,100)||!Array.isArray(v.elements)||v.elements.length>500)
    throw Error('UQA_SELECTOR_INVENTORY');
  for(const e of v.elements)if(!exact(e,'identity,label,role,testId')||!text(e.identity,100)||
    !(e.testId===null||testId(e.testId))||!(e.role===null||text(e.role,80))||
    !(e.label===null||text(e.label,120)))throw Error('UQA_SELECTOR_INVENTORY');
}
export function rankSelectors({identity,builds}){
  if(!text(identity,100)||!Array.isArray(builds)||builds.length!==2)throw Error('UQA_SELECTOR_INPUT');
  builds.forEach(inventory);
  if(builds[0].build===builds[1].build)throw Error('UQA_SELECTOR_BUILD');
  const candidates=[];
  for(const kind of ['role','label','testId']){
    const values=[...new Set(builds.flatMap(b=>b.elements.filter(e=>e.identity===identity&&e[kind]).map(e=>e[kind])))];
    for(const value of values){
      const matches=builds.map(b=>b.elements.filter(e=>e[kind]===value));
      const unique=matches.every(m=>m.length===1&&m[0].identity===identity);
      candidates.push({kind,value,unique,executable:unique&&kind==='testId'});
    }
  }
  return freeze(candidates);
}
export function selectorProposal({version,index,identity,builds,target},{author,now}){
  verifyStudioVersion(version);identifier(author);
  if(!Number.isSafeInteger(index)||index<0||index>=version.scenario.steps.length||!testId(target)||
    !Number.isSafeInteger(now))throw Error('UQA_SELECTOR_INPUT');
  const step=version.scenario.steps[index];
  if(step.op==='goto'||!step.target||step.target===target)throw Error('UQA_SELECTOR_STEP');
  const candidates=rankSelectors({identity,builds});
  const original=builds[0].elements.filter(e=>e.testId===step.target);
  if(original.length!==1||original[0].identity!==identity)throw Error('UQA_SELECTOR_SOURCE');
  if(!candidates.some(c=>c.kind==='testId'&&c.value===target&&c.executable))throw Error('UQA_SELECTOR_AMBIGUOUS');
  const scenario=snapshot(version.scenario);scenario.steps[index].target=target;
  validateStudioScenario(scenario,scenario.steps.filter(s=>s.op==='goto').map(s=>s.path));
  const body=snapshot({source:{id:version.id,revision:version.revision,digest:version.digest},
    index,previous:step.target,target,identity,builds,author,created:now,scenario,candidates});
  return freeze({...body,digest:digest(body)});
}
export function verifySelectorProposal(p){
  if(!p||!p.digest)throw Error('UQA_SELECTOR_CHANGED');
  const {digest:hash,...body}=p;
  if(hash!==digest(body))throw Error('UQA_SELECTOR_CHANGED');
  return p;
}
export function selectorDraft(proposal,source,{rollback=false}={}){
  verifySelectorProposal(proposal);verifyStudioVersion(source);
  if(source.id!==proposal.source.id||source.revision!==proposal.source.revision||source.digest!==proposal.source.digest)
    throw Error('UQA_SELECTOR_SOURCE');
  return freeze({source:proposal.source,proposalDigest:proposal.digest,state:'draft',
    scenario:snapshot(rollback?source.scenario:proposal.scenario),rollback});
}
