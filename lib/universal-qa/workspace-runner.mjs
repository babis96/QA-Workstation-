import { runReservedFixture } from './reserved-fixture.mjs';
import { executeAuthorizedWeb } from './authorized-web.mjs';
import { executeAuthorizedRest } from './authorized-rest.mjs';
import { executeAuthorizedDiscovery } from './site-discovery.mjs';

export const workspaceDrivers=Object.freeze(['web','api','quality','forms','crud','workflow','graphql','events','ai','authorized-rest','authorized-web','authorized-discovery','studio','business','data','responsive','identity','stack','capacity','localization','discovery']);
export const fixtureDrivers=Object.freeze(['web','api','quality','forms','crud','workflow','graphql','events','ai','studio','business','data','responsive','identity','stack','capacity','localization','discovery']);
export async function executeWorkspaceRun({store,token,id,revision,driver,policyDigest,browser=null,browsers=null,leaseMs=60000}){
  if(!fixtureDrivers.includes(driver)||!/^[a-f0-9]{64}$/.test(policyDigest||''))throw Error('UQA_RUNNER_CONFIG');
  if(['web','quality','forms','studio','responsive'].includes(driver)&&!browser&&!browsers)throw Error('UQA_BROWSER_REQUIRED');
  const claim=store.claim(token,id,revision,leaseMs);
  let lost=false;
  const stopped=()=>{try{if(lost)return true;store.checkLease(token,id,claim.secret);return false;}
    catch{lost=true;return true;}};
  const timer=setInterval(()=>{
    try{store.renew(token,id,claim.secret,leaseMs);}catch{lost=true;}
  },Math.max(250,Math.floor(leaseMs/3)));
  timer.unref();
  try{
    const first=claim.plan.cases.find(c=>c.executable);
    const output=await runReservedFixture({driver,policyDigest,plan:claim.plan,grant:claim.plan.grant,run:id,
      browser,...(browsers?{browsers}:{}),startPath:first?.path,isStopped:stopped});
    if(stopped())throw Error('UQA_LEASE_DENIED');
    return store.complete(token,id,claim.secret,output);
  }catch(error){
    try{store.fail(token,id,claim.secret);}catch{}
    throw error;
  }finally{clearInterval(timer);}
}

// Staging runs have a separate, durable request budget and never use the fixture gateway.
export async function executeAuthorizedWorkspaceRun({store,token,id,revision,driver='authorized-rest',browser=null,leaseMs=60000}){
  const claim=store.claim(token,id,revision,leaseMs);
  let lost=false;
  const stopped=()=>{try{if(lost)return true;store.checkLease(token,id,claim.secret);return false;}
    catch{lost=true;return true;}};
  const timer=setInterval(()=>{try{store.renew(token,id,claim.secret,leaseMs);}catch{lost=true;}},
    Math.max(250,Math.floor(leaseMs/3)));timer.unref();
  try{
    const authorization=store.authorizedRestConfig(token,id,claim.secret);
    const execute=driver==='authorized-rest'?executeAuthorizedRest:driver==='authorized-web'?executeAuthorizedWeb:
      driver==='authorized-discovery'?executeAuthorizedDiscovery:null;
    if(!execute)throw Error('UQA_RUNNER_CONFIG');
    const output=await execute({plan:claim.plan,grant:claim.plan.grant,run:id,authorization,browser,
      reserve:path=>store.reserveRestRequest(token,id,claim.secret,path),isStopped:stopped});
    if(stopped())throw Error('UQA_LEASE_DENIED');
    return store.complete(token,id,claim.secret,output);
  }catch(error){try{store.fail(token,id,claim.secret);}catch{}throw error;}
  finally{clearInterval(timer);}
}
