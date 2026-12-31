// Fixed synthetic financial contracts only. This runner accepts no merchant URL.
import {generateKeyPairSync} from 'node:crypto';
import {chromium,firefox,webkit} from 'playwright';
import {financialCases} from '../fixtures/ecja-financial-cases.mjs';
import {startFinancialFixture,readFinancialUi} from './ecja-financial-lab.mjs';
import {sealFinancialObservation,verifyFinancialObservation} from './ecja-financial-observation.mjs';
import {installFixtureBrowserGuard} from './qbe-execution-gateway.mjs';
import {DEFAULT_VIEWPORT,fixtureViewports} from './fixture-viewports.mjs';

const browsers={chromium,firefox,webkit};
const allEngines=Object.keys(browsers);
const fail=()=>{throw Error('ECJA_LOCAL_FINANCIAL_PLAN_INVALID');};

function planOf(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||
  Object.keys(input).some(k=>!['ids','engines','viewport'].includes(k)))fail();
 const cases=financialCases(),byId=new Map(cases.map(c=>[c.id,c]));
 const ids=input.ids,engines=input.engines??allEngines;
 if(!Array.isArray(ids)||!ids.length||ids.length>cases.length||new Set(ids).size!==ids.length||
  ids.some(id=>!byId.has(id))||!Array.isArray(engines)||!engines.length||
  new Set(engines).size!==engines.length||engines.some(e=>!allEngines.includes(e)))fail();
 const viewport=fixtureViewports([input.viewport??DEFAULT_VIEWPORT])[0];
 return {cases:ids.map(id=>byId.get(id)),engines:[...engines],viewport};
}

async function observe(browser,item,index,engine,viewport,signer,trustedKeys){
 const fixture=await startFinancialFixture(item.id,index);
 let context;
 try{
  context=await browser.newContext({viewport,serviceWorkers:'block'});
  await installFixtureBrowserGuard(context,fixture.origin,{requests:5,bytes:131072,pages:1,durationMs:30000});
  const page=await context.newPage(),response=await page.goto(fixture.origin+'/quote',{waitUntil:'domcontentloaded',timeout:15000});
  if(response?.status()!==200||page.url()!==fixture.origin+'/quote')throw Error('FINANCIAL_PAGE_UNAVAILABLE');
  const ui=await readFinancialUi(page);
  const apiResponse=await context.request.get(fixture.origin+'/api/quote',{maxRedirects:0,timeout:15000});
  if(apiResponse.status()!==200)throw Error('FINANCIAL_API_UNAVAILABLE');
  const api=await apiResponse.json();
  const bytes=Buffer.from(JSON.stringify({sessionId:fixture.sessionId,ui,api}));
  const expected={caseId:item.id,variantIndex:index,sessionId:fixture.sessionId,engine,viewport};
  const receipt=sealFinancialObservation(bytes,expected,signer);
  verifyFinancialObservation(bytes,receipt,{expected,trustedKeys,maxAgeMs:60000});
  // Only the signed synthetic receipt is retained. Raw UI and API data stay local.
  return receipt;
 }finally{try{if(context)await context.close();}finally{await fixture.close();}}
}

// A subset is useful for diagnostics, but cannot establish full matrix coverage.
// Browser launch failures and assertion failures remain visible for each case.
export async function runLocalFinancialCoverage(input){
 const plan=planOf(input),{privateKey,publicKey}=generateKeyPairSync('ed25519');
 const signer={signerId:'local-financial-run',privateKey};
 const trustedKeys=new Map([[signer.signerId,publicKey]]);
 const rows=plan.cases.map(item=>({id:item.id,variants:item.variants.length,projects:[]}));
 for(const engine of plan.engines){
  let browser;
  try{browser=await browsers[engine].launch({headless:true});}
  catch{
   for(const row of rows)row.projects.push({engine,status:'blocked',reason:'BROWSER_UNAVAILABLE',observations:[]});
   continue;
  }
  try{
   for(const [i,item] of plan.cases.entries()){
    const observations=[];
    let reason=null;
    for(let index=0;index<item.variants.length;index++){
     try{observations.push(await observe(browser,item,index,engine,plan.viewport,signer,trustedKeys));}
     catch{reason='OBSERVATION_FAILED';break;}
    }
    rows[i].projects.push({engine,status:reason?'failed':'observed',reason,observations});
   }
  }finally{await browser.close();}
 }
 const complete=plan.engines.length===allEngines.length&&rows.every(r=>
  r.projects.length===allEngines.length&&r.projects.every(p=>p.status==='observed'&&p.observations.length===r.variants));
 return {version:1,scope:'local-synthetic-financial-only',viewport:plan.viewport,
  complete,independentlyCertified:false,releaseAuthorized:false,rows};
}
