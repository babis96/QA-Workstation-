// Local-only execution of fixed synthetic contracts. Unimplemented cases stay blocked.
import fs from 'node:fs';
import {mergeEcjaSpecifications} from './ecja-specifications.mjs';
import {reviewEcjaExecution} from './ecja-execution-plan.mjs';
import {financialCases} from '../fixtures/ecja-financial-cases.mjs';
import {localCheckoutCaseIds,runLocalCheckoutCoverage} from './ecja-local-checkout-runner.mjs';
import {runLocalFinancialCoverage} from './ecja-local-financial-runner.mjs';
import {DEFAULT_VIEWPORT,fixtureViewports} from './fixture-viewports.mjs';

const read=name=>JSON.parse(fs.readFileSync(new URL(name,import.meta.url),'utf8'));
const catalog=mergeEcjaSpecifications(read('./ecja-catalog.json'),read('./ecja-specifications.json'));
const review=new Map(reviewEcjaExecution(catalog).map(r=>[r.id,r]));
const checkout=new Set(localCheckoutCaseIds()),financial=new Set(financialCases().map(c=>c.id));
const projects=['chromium','firefox','webkit'];
const invalid=()=>{throw Error('ECJA_LOCAL_COVERAGE_PLAN_INVALID');};

export function planLocalEcjaCoverage(input={}){
 if(!input||typeof input!=='object'||Array.isArray(input)||
  Object.keys(input).some(k=>!['ids','engines','viewport'].includes(k)))invalid();
 const ids=input.ids??catalog.map(c=>c.id),engines=input.engines??projects;
 if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!review.has(id))||
  !Array.isArray(engines)||!engines.length||new Set(engines).size!==engines.length||
  engines.some(e=>!projects.includes(e)))invalid();
 const viewport=fixtureViewports([input.viewport??DEFAULT_VIEWPORT])[0];
 return {viewport,engines:[...engines],cases:ids.map(id=>{
  const r=review.get(id),runner=checkout.has(id)?'owned-checkout':financial.has(id)?'owned-financial':null;
  return {id,runner,executionType:r.executionType,planReason:runner?null:
   id==='ECJA-T013'?'SCOPED_ORDER_REQUIRED':r.blockedReason};
 })};
}

export async function runLocalEcjaCoverage(input={}){
 const plan=planLocalEcjaCoverage(input),results=new Map();
 for(const [runner,execute] of [['owned-checkout',runLocalCheckoutCoverage],['owned-financial',runLocalFinancialCoverage]]){
  const ids=plan.cases.filter(c=>c.runner===runner).map(c=>c.id);
  if(!ids.length)continue;
  const report=await execute({ids,engines:plan.engines,viewport:plan.viewport});
  for(const row of report.rows)results.set(row.id,row.projects);
 }
 const rows=plan.cases.map(item=>{
  if(!item.runner)return {...item,status:'blocked',reason:'NO_OWNED_LOCAL_RUNNER',projects:[]};
  const observations=results.get(item.id);
  if(!observations||observations.length!==plan.engines.length)throw Error('ECJA_LOCAL_RESULT_INCOMPLETE');
  const failed=observations.some(p=>p.status==='failed');
  const all=plan.engines.length===projects.length&&observations.every(p=>p.status==='observed');
  return {...item,status:failed?'failed':all?'observed-local':'blocked',
   reason:failed?'OBSERVATION_FAILED':all?null:'BROWSER_MATRIX_INCOMPLETE',projects:observations};
 });
 return {version:1,scope:'owned-synthetic-only',viewport:plan.viewport,engines:plan.engines,
  complete:rows.every(r=>r.status==='observed-local'),independentlyCertified:false,releaseAuthorized:false,rows};
}
