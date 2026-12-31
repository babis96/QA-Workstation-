// Local-only execution of fixed synthetic contracts. Unimplemented cases stay blocked.
import fs from 'node:fs';
import {mergeEcjaSpecifications} from './ecja-specifications.mjs';
import {reviewEcjaExecution} from './ecja-execution-plan.mjs';
import {financialCases} from '../fixtures/ecja-financial-cases.mjs';
import {localCheckoutCaseIds,runLocalCheckoutCoverage} from './ecja-local-checkout-runner.mjs';
import {runLocalFinancialCoverage} from './ecja-local-financial-runner.mjs';
import {localStorefrontCaseIds,runLocalStorefrontCoverage} from './ecja-local-storefront-runner.mjs';
import {localBoundaryCaseIds,runLocalBoundaryCoverage} from './ecja-local-boundary-runner.mjs';
import {localPaymentCaseIds,runLocalPaymentCoverage} from './ecja-local-payment-runner.mjs';
import {localJourneyCaseIds,runLocalJourneyCoverage} from './ecja-local-journey-runner.mjs';
import {localPerformanceCaseIds,runLocalPerformanceCoverage} from './ecja-local-performance-runner.mjs';
import {localTransportCaseIds,runLocalTransportCoverage} from './ecja-local-transport-runner.mjs';
import {runLocalVisualCoverage} from './ecja-local-visual-runner.mjs';
import {DEFAULT_VIEWPORT,fixtureViewports} from './fixture-viewports.mjs';

const read=name=>JSON.parse(fs.readFileSync(new URL(name,import.meta.url),'utf8'));
const catalog=mergeEcjaSpecifications(read('./ecja-catalog.json'),read('./ecja-specifications.json'));
const review=new Map(reviewEcjaExecution(catalog).map(r=>[r.id,r]));
const checkout=new Set(localCheckoutCaseIds()),financial=new Set(financialCases().map(c=>c.id)),
 storefront=new Set(localStorefrontCaseIds()),boundary=new Set(localBoundaryCaseIds()),payment=new Set(localPaymentCaseIds()),
 journey=new Set(localJourneyCaseIds()),performance=new Set(localPerformanceCaseIds()),transport=new Set(localTransportCaseIds());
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
  const r=review.get(id),runner=checkout.has(id)?'owned-checkout':financial.has(id)?'owned-financial':storefront.has(id)?'owned-storefront':boundary.has(id)?'owned-boundary':payment.has(id)?'owned-payment':journey.has(id)?'owned-journey':performance.has(id)?'owned-performance':transport.has(id)?'owned-transport':id==='ECJA-T077'?'approved-visual':null;
  return {id,runner,executionType:r.executionType,planReason:runner?null:
   id==='ECJA-T013'?'SCOPED_ORDER_REQUIRED':r.blockedReason};
 })};
}

export async function runLocalEcjaCoverage(input={}){
 const plan=planLocalEcjaCoverage(input),results=new Map();
 const boundaryIds=plan.cases.filter(c=>c.runner==='owned-boundary').map(c=>c.id);
 if(boundaryIds.length)for(const row of await runLocalBoundaryCoverage({ids:boundaryIds}))results.set(row.id,row);
 const paymentIds=plan.cases.filter(c=>c.runner==='owned-payment').map(c=>c.id);
 if(paymentIds.length)for(const row of (await runLocalPaymentCoverage({ids:paymentIds})).rows)results.set(row.id,row);
 const performanceIds=plan.cases.filter(c=>c.runner==='owned-performance').map(c=>c.id);
 if(performanceIds.length){
  if(plan.engines.includes('chromium')){
   for(const row of (await runLocalPerformanceCoverage({ids:performanceIds})).rows)results.set(row.id,row);
  }else for(const id of performanceIds)results.set(id,{id,status:'blocked',reason:'CHROMIUM_LAB_REQUIRED'});
 }
 const transportIds=plan.cases.filter(c=>c.runner==='owned-transport').map(c=>c.id);
 if(transportIds.length){
  const report=await runLocalTransportCoverage({ids:transportIds,engines:plan.engines});
  for(const row of report.rows)results.set(row.id,row.projects);
 }
 for(const [runner,execute] of [['owned-checkout',runLocalCheckoutCoverage],['owned-financial',runLocalFinancialCoverage],['owned-storefront',runLocalStorefrontCoverage],['owned-journey',runLocalJourneyCoverage]]){
  const ids=plan.cases.filter(c=>c.runner===runner).map(c=>c.id);
  if(!ids.length)continue;
  const report=await execute({ids,engines:plan.engines,viewport:plan.viewport});
  for(const row of report.rows)results.set(row.id,row.projects);
 }
 if(plan.cases.some(c=>c.runner==='approved-visual')){
  const report=await runLocalVisualCoverage({engines:plan.engines});
  results.set('ECJA-T077',report.rows[0].projects);
 }
 const rows=plan.cases.map(item=>{
  if(!item.runner)return {...item,status:'blocked',reason:'NO_OWNED_LOCAL_RUNNER',projects:[]};
  if(['owned-boundary','owned-payment','owned-performance'].includes(item.runner)){
   const row=results.get(item.id);
   return {...item,status:row?.status==='observed-local'?'observed-local':row?.status==='blocked'?'blocked':'failed',
    reason:row?.reason??null,projects:[],evidence:row?.evidence??null};
  }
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
