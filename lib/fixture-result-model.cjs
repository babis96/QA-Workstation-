'use strict';
const {buildResultModel,hash}=require('./qa-result-model.cjs');
const engines=['chromium','firefox','webkit'];
const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const validViewport=v=>v&&Number.isSafeInteger(v.width)&&Number.isSafeInteger(v.height)&&
 v.width>=320&&v.width<=2560&&v.height>=480&&v.height<=1600;
const profile=(engine,v,views)=>views.length===1&&v.width===1280&&v.height===720?
 engine:engine+'@'+v.width+'x'+v.height;
const identity=(id,engine,v,views)=>profile(engine,v,views)+':'+id;
const fail=()=>{throw Error('INVALID_FIXTURE_RESULT_MODEL');};
function fixtureResultModel({scopeRevision,plannedCases,businessCases,viewports,results}){
 if(!Array.isArray(plannedCases)||!plannedCases.length||plannedCases.length>10||
  !plannedCases.every(validId)||new Set(plannedCases).size!==plannedCases.length||
  !Array.isArray(businessCases)||new Set(businessCases).size!==businessCases.length||
  businessCases.some(id=>!plannedCases.includes(id))||!Array.isArray(viewports)||!viewports.length||
  viewports.length>5||!viewports.every(validViewport)||
  new Set(viewports.map(v=>v.width+'x'+v.height)).size!==viewports.length||!Array.isArray(results))fail();
 const plan=[],observations=[],findings=[],seen=new Set();
 const desc=(id,engine,v,source)=>({caseId:id,attempt:1,profile:profile(engine,v,viewports),source});
 for(const id of plannedCases)for(const engine of engines)for(const v of viewports){
  plan.push(desc(id,engine,v,'browser'));
  if(businessCases.includes(id))plan.push(desc(id,engine,v,'api'));
 }
 for(const r of results){
  if(!r||!plannedCases.includes(r.id)||!engines.includes(r.engine)||!validViewport(r.viewport)||
   !viewports.some(v=>v.width===r.viewport.width&&v.height===r.viewport.height)||
   r.identity!==identity(r.id,r.engine,r.viewport,viewports)||seen.has(r.identity)||
   !['expected','unexpected','skipped'].includes(r.status))fail();
  seen.add(r.identity);
  const browser=desc(r.id,r.engine,r.viewport,'browser');
  const status=r.status==='expected'?'passed':r.status==='unexpected'?'failed':
   ['access-blocked','runner-error','incomplete-data'].includes(r.outcomeKind)?'blocked':'skipped';
  const why=typeof r.reason==='string'&&/^[A-Z][A-Z0-9_]{0,63}$/.test(r.reason)?r.reason:null;
  observations.push({...browser,status,reason:why});
  if(r.apiStatus!=null){
   if(!businessCases.includes(r.id)||!['passed','failed','blocked'].includes(r.apiStatus))fail();
   observations.push({...desc(r.id,r.engine,r.viewport,'api'),status:r.apiStatus,
    reason:r.apiStatus==='passed'?'EXPECTED_OBSERVATIONS':r.apiStatus==='failed'?'API_FIELD_MISMATCH':'API_OBSERVATION_INCOMPLETE'});
  }
  for(const f of r.modelFindings??r.findings??[]){
   if(!f||typeof f.fingerprint!=='string'||!/^([a-f0-9]{64})$/.test(f.fingerprint)||
    !['ui','api'].includes(f.source)||typeof f.confirmed!=='boolean')fail();
   const target=desc(r.id,r.engine,r.viewport,f.source==='api'?'api':'browser');
   if(f.source==='api'&&!businessCases.includes(r.id))fail();
   findings.push({id:hash(JSON.stringify([r.identity,f.fingerprint])),origin:f.source,
    decision:f.confirmed?'confirmed':'needs-retest',target});
  }
 }
 return buildResultModel({scopeDigest:scopeRevision,plan,observations,findings});
}
module.exports={fixtureResultModel};
