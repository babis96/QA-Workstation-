import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import delivery from './qbe-delivery.cjs';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const id=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(s);
function fail(){throw Error('CLIENT_RENDER_PRIVATE_STAGE_REQUIRED');}
function privateDirectory(value){
 if(typeof value!=='string'||!path.isAbsolute(value))fail();
 const dir=privatePath.assertPrivatePath(value),stat=fs.lstatSync(dir);
 if(!stat.isDirectory()||fs.realpathSync(dir)!==dir||(stat.mode&0o077)!==0)fail();
 privatePath.assertPrivatePath(path.join(dir,'docs'));
 return dir;
}
function privateFile(value){
 const file=privatePath.assertPrivatePath(value),stat=fs.lstatSync(file);
 if(!stat.isFile()||stat.nlink!==1||stat.size>50000000||fs.realpathSync(file)!==file)fail();
 return file;
}
function syntheticScope(scope){
 if(!scope||!['local','fixture'].includes(scope.environment)||typeof scope.origin!=='string')return false;
 try{
  const url=new URL(scope.origin);
  return url.protocol==='http:'&&['127.0.0.1','localhost','[::1]'].includes(url.hostname)&&
   !url.username&&!url.password;
 }catch{return false;}
}
// Client rendering is permitted inside the private export staging directory.
// Synthetic demos may render only in a private directory with loopback scopes.
export function requirePrivateClientRender({cwd,site,runKey,scopes,env=process.env}){
 if(!site||!digest(runKey))fail();
 const dir=privateDirectory(cwd);
 if(env.QA_PRIVATE_RENDER_ROOT){
  if(privateDirectory(env.QA_PRIVATE_RENDER_ROOT)!==dir||!path.basename(dir).startsWith('.qa-export-')||
   !digest(env.QA_PRIVATE_RENDER_SCOPE_DIGEST)||!env.QBE_LOCAL_POLICY)fail();
  const policy=JSON.parse(fs.readFileSync(privateFile(env.QBE_LOCAL_POLICY),'utf8'));
  if(!['tenantId','orderId','runId'].every(k=>id(policy.scope?.[k]))||!policy.testScopePath)fail();
  const scope=JSON.parse(fs.readFileSync(privateFile(policy.testScopePath),'utf8'));
  if(delivery.canonicalScopeDigest(scope)!==env.QA_PRIVATE_RENDER_SCOPE_DIGEST||
   sha(fs.readFileSync(privateFile(path.join(dir,'results.json'))))!==runKey)fail();
  return 'private-stage';
 }
 if(env.QA_SYNTHETIC_DEMO==='1'&&Array.isArray(scopes)&&scopes.length&&scopes.every(syntheticScope))return 'synthetic';
 fail();
}

// PDF rendering must validate the same input and destination as the dashboard.
export function requireClientRenderInput({cwd,site,env=process.env}){
 const dir=privateDirectory(cwd),bytes=fs.readFileSync(privateFile(path.join(dir,'results.json')));
 const data=JSON.parse(bytes.toString('utf8')),scopes=[];
 function visit(suite){
  for(const spec of suite.specs||[])for(const result of spec.tests||[]){
   const annotation=(result.annotations||[]).find(a=>a.type==='checkout-scope');
   if(annotation)scopes.push(JSON.parse(annotation.description));
  }
  for(const child of suite.suites||[])visit(child);
 }
 for(const suite of data.suites||[])visit(suite);
 return requirePrivateClientRender({cwd:dir,site,runKey:sha(bytes),scopes,env});
}
