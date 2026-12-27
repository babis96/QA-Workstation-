import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import delivery from './qbe-delivery.cjs';
import {readPrivateBytes} from './private-record-store.mjs';
import {requirePrivateOutputDirectory,writePrivateReportPdfBundle} from './legacy-private-output.mjs';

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
 let tests=0;
 function visit(suite,parent=''){
  const title=suite.title&&!suite.title.endsWith('.ts')?suite.title:parent;
  for(const spec of suite.specs||[])for(const result of spec.tests||[]){
   tests++;
   if(title.split(' · ')[0]!==site)throw Error('CLIENT_RENDER_SCOPE_MISMATCH');
   const annotations=(result.annotations||[]).filter(a=>a.type==='checkout-scope'||
    (env.QA_SYNTHETIC_DEMO==='1'&&a.type==='fixture-render-scope'));
   if(annotations.length>1)throw Error('CLIENT_RENDER_SCOPE_MISMATCH');
   const annotation=annotations[0];
   scopes.push(annotation?JSON.parse(annotation.description):null);
  }
  for(const child of suite.suites||[])visit(child,title);
 }
 for(const suite of data.suites||[])visit(suite);
 if(!tests||new Set(scopes.filter(Boolean).map(s=>JSON.stringify([s.client,s.environment,s.origin]))).size>1)
  throw Error('CLIENT_RENDER_SCOPE_MISMATCH');
 return requirePrivateClientRender({cwd:dir,site,runKey:sha(bytes),scopes,env});
}

const pdfPlans=new WeakMap();
const pdfInputs={index:'report', 'premium-el':'premium-el', 'premium-en':'premium-en'};
function readPdfStage({cwd,site,premium,env}){
 if(typeof site!=='string'||!site.trim()||site.length>200||/[\r\n\0]/.test(site)||
  typeof cwd!=='string'||!path.isAbsolute(cwd)||typeof premium!=='boolean')fail();
 const root=requirePrivateOutputDirectory(cwd,{root:cwd});
 const directory=requirePrivateOutputDirectory(path.join(root,'docs'),{root:path.join(root,'docs')});
 requireClientRenderInput({cwd:root,site,env});
 const names=premium?['index','premium-el','premium-en']:['index'];
 const inputs={},hashes={results:sha(readPrivateBytes(path.join(root,'results.json'),50000000))};
 if(env.QA_PRIVATE_RENDER_ROOT){
  const policyBytes=readPrivateBytes(privateFile(env.QBE_LOCAL_POLICY),50000000);
  const policy=JSON.parse(policyBytes.toString('utf8'));
  hashes.policy=sha(policyBytes);
  hashes.scope=sha(readPrivateBytes(privateFile(policy.testScopePath),50000000));
 }
 for(const name of names){
  const file=privatePath.assertPrivatePath(path.join(directory,name+'.html'));
  const bytes=readPrivateBytes(file,50000000);
  try{inputs[name]=new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{fail();}
  if(!inputs[name])fail();
  hashes[name]=sha(bytes);
  const output=privatePath.assertPrivatePath(path.join(directory,pdfInputs[name]+'.pdf'));
  try{fs.lstatSync(output);throw Error('PRIVATE_REPORT_PDF_EXISTS');}
  catch(error){if(error.code!=='ENOENT')throw error;}
 }
 return {directory,inputs,hashes,names};
}

// Render only the exact private input bytes admitted here. Recheck the stage
// before publishing so changed results, HTML or policy cannot reuse the plan.
export function preparePrivatePdfRender({cwd,site,premium=false,env=process.env}){
 const options={cwd,site,premium,env:{...env}};
 const stage=readPdfStage(options);
 const plan=Object.freeze({inputs:Object.freeze(stage.inputs)});
 pdfPlans.set(plan,{options,hashes:stage.hashes,names:stage.names});
 return plan;
}
export function publishPrivatePdfRender(plan,outputs){
 const saved=pdfPlans.get(plan);
 if(!saved||!outputs||typeof outputs!=='object'||
  Object.keys(outputs).sort().join(',')!==saved.names.slice().sort().join(','))
  throw Error('PRIVATE_REPORT_PDF_INVALID');
 const current=readPdfStage(saved.options);
 if(JSON.stringify(current.hashes)!==JSON.stringify(saved.hashes))throw Error('PRIVATE_REPORT_STAGE_CHANGED');
 const entries=Object.fromEntries(saved.names.map(name=>[pdfInputs[name]+'.pdf',outputs[name]]));
 writePrivateReportPdfBundle(current.directory,entries);
 pdfPlans.delete(plan);
}
