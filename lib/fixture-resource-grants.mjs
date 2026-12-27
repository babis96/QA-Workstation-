import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import {evaluateAction} from './onboarding/permission-guard.mjs';
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const validPath=s=>typeof s==='string'&&/^\/[a-zA-Z0-9/_-]*$/.test(s);
export function requireFixtureEnvironment(permission,target){
 if(permission?.environment==='staging')throw Error('STAGING_ENVIRONMENT_REQUIRES_SEPARATE_ADAPTER');
 if(permission?.environment==='production')throw Error('PRODUCTION_ENVIRONMENT_REQUIRES_SEPARATE_POLICY');
 if(permission?.environment!=='local-fixture')throw Error('FIXTURE_ENVIRONMENT_REQUIRED');
 assertFixtureTarget(target);
}
// Exact paths, methods, resource kinds and attempt limits are independently granted.
export function createFixtureResourceAdmission(permission,target,{purpose,scope,store,digest}={}){
 requireFixtureEnvironment(permission,target);
 const origin=assertFixtureTarget(target).origin,grants=permission.resourceGrants;
 if(!['preflight','execution'].includes(purpose)||!Array.isArray(grants)||!grants.length||grants.length>200)
  throw Error('RESOURCE_GRANTS_REQUIRED');
 const ids=new Set(),routes=new Set();
 const checked=grants.map(g=>{
  if(!g||!id(g.id)||ids.has(g.id)||!['preflight','execution'].includes(g.purpose)||
   !g.id.startsWith(g.purpose+'_')||!['page','api','asset'].includes(g.kind)||!validPath(g.path)||
   !Array.isArray(g.methods)||!g.methods.length||g.methods.some(m=>!['GET','HEAD'].includes(m))||
   new Set(g.methods).size!==g.methods.length||!Number.isSafeInteger(g.maxUses)||g.maxUses<1||g.maxUses>10000)
   throw Error('RESOURCE_GRANT_INVALID');
  ids.add(g.id);
  for(const method of g.methods){
   const key=JSON.stringify([g.purpose,g.kind,g.path,method]);
   if(routes.has(key))throw Error('RESOURCE_GRANT_AMBIGUOUS');
   routes.add(key);
  }
  return {...g,methods:[...g.methods]};
 });
 if(!store||!scope||typeof digest!=='string')throw Error('RESOURCE_SCOPE_REQUIRED');
 return request=>{
  try{
   const url=new URL(request.url()),method=request.method();
   if(url.origin!==origin||url.search||url.hash||!validPath(url.pathname)||
    typeof request.isNavigationRequest!=='function'||typeof request.resourceType!=='function')return false;
   const kind=request.isNavigationRequest()?'page':['fetch','xhr'].includes(request.resourceType())?'api':'asset';
   if(!evaluateAction(permission,{url:url.href,method,scope}).allowed||store.isExecutionStopped())return false;
   const grant=checked.find(g=>g.purpose===purpose&&g.kind===kind&&g.path===url.pathname&&g.methods.includes(method));
   if(!grant)return false;
   return store.claimFixtureResource(scope,digest,grant.id,grant.maxUses,{preflight:purpose==='preflight'});
  }catch{return false;}
 };
}
