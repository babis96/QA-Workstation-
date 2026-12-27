import path from 'node:path';
import {validSlug} from '../dashboard/report-contract.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {acquirePrivateArtifactLock,privateArtifactDirectory,readPrivateArtifact,writePrivateArtifact}
 from '../lib/private-artifact-files.mjs';

// The legacy plans file remains separate from the current dashboard plan.
// Both are private, and a missing or invalid tenant must never be inferred.
function tenantDirectory(root,slug){
 if(typeof root!=='string'||!path.isAbsolute(root)||!validSlug(slug))throw Error('LEGACY_PLAN_SCOPE_INVALID');
 const base=privateArtifactDirectory(root),dir=path.join(base,slug);
 try{privateArtifactDirectory(dir);}catch(error){if(error.code==='ENOENT')return null;throw error;}
 const bytes=readPrivateArtifact(path.join(dir,'client-config.json'),1000000);
 if(!bytes)return null;
 let cfg;
 try{cfg=JSON.parse(bytes.toString('utf8'));}catch{throw Error('LEGACY_PLAN_INVALID');}
 if(cfg?.slug!==slug)throw Error('LEGACY_PLAN_SCOPE_INVALID');
 return dir;
}
function validatePlan(plan){
 if(!plan||typeof plan!=='object'||Array.isArray(plan)||
  typeof plan.id!=='string'||!/^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(plan.id)||
  !Array.isArray(plan.cases)||!plan.cases.length||plan.cases.length>500||
  plan.cases.some(c=>!c||typeof c!=='object'||Array.isArray(c)))
  throw Error('LEGACY_PLAN_INVALID');
 assertClientArtifactValues(plan);
 if(Buffer.byteLength(JSON.stringify(plan))>900000)throw Error('LEGACY_PLAN_INVALID');
 return plan;
}
export function loadTestPlans(root,slug){
 const dir=tenantDirectory(root,slug);
 if(!dir)return [];
 const bytes=readPrivateArtifact(path.join(dir,'test-plans.json'),16000000);
 if(!bytes)return [];
 let plans;
 try{plans=JSON.parse(bytes.toString('utf8'));}catch{throw Error('LEGACY_PLAN_INVALID');}
 if(!Array.isArray(plans)||plans.length>500)throw Error('LEGACY_PLAN_INVALID');
 const ids=new Set();
 for(const plan of plans){validatePlan(plan);if(ids.has(plan.id))throw Error('LEGACY_PLAN_INVALID');ids.add(plan.id);}
 return plans;
}
function lockPlans(file){
 const deadline=Date.now()+5000,wait=new Int32Array(new SharedArrayBuffer(4));
 while(true){
  try{return acquirePrivateArtifactLock(file);}
  catch(error){
   if(error.message!=='PRIVATE_ARTIFACT_BUSY'||Date.now()>=deadline)throw error;
   Atomics.wait(wait,0,0,25);
  }
 }
}
export function saveTestPlan(root,slug,plan){
 validatePlan(plan);
 const dir=tenantDirectory(root,slug);
 if(!dir)throw Error('LEGACY_PLAN_SCOPE_INVALID');
 const lock=lockPlans(path.join(dir,'.legacy-plans.lock'));
 try{
  const plans=loadTestPlans(root,slug).filter(p=>p.id!==plan.id);
  if(plans.length>=500)throw Error('LEGACY_PLAN_INVALID');
  const next={...plan,updatedAt:new Date().toISOString()};
  validatePlan(next);plans.push(next);
  const bytes=Buffer.from(JSON.stringify(plans,null,2)+'\n');
  if(bytes.length>16000000)throw Error('LEGACY_PLAN_INVALID');
  writePrivateArtifact(path.join(dir,'test-plans.json'),bytes);
  return next;
 }finally{lock.release();}
}
