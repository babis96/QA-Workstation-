import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {projectControlPanelState} from '../lib/control-panel-state.mjs';
import {readPrivateArtifact} from '../lib/private-artifact-files.mjs';
import {requirePrivateOutputDirectory} from '../lib/legacy-private-output.mjs';

const repoRoot=fileURLToPath(new URL('..',import.meta.url));
const port=Number(process.env.QA_UI_PORT||4173),host='127.0.0.1';
const presets={
 pipeline:['scripts/run-ops-pipeline.mjs'],
 staging:['scripts/run-staging-check.mjs','--config','config/qa.targets.staging.example.json'],
 handoff:['scripts/build-client-handoff.mjs']
};
function readArtifact(name,json=false){
 try{
  const root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT;
  const bytes=readPrivateArtifact(path.join(root,name),16000000);
  if(!bytes)return null;
  const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
  return json?JSON.parse(text):text;
 }catch{return null;}
}
function getState(){
 let commit='unknown';
 try{commit=execFileSync('git',['rev-parse','--short','HEAD'],{cwd:repoRoot,encoding:'utf8'}).trim();}catch{}
 return projectControlPanelState({commit,timestamp:new Date().toISOString(),
  pipeline:readArtifact('summary.json',true),staging:readArtifact('staging-summary.json',true),
  handoff:readArtifact('handoff.json',true),handoffMd:readArtifact('HANDOFF.md')});
}
function sendJson(res,status,payload){
 res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store',
  'x-content-type-options':'nosniff'});
 res.end(JSON.stringify(payload));
}
const server=http.createServer((req,res)=>{
 const authority=host+':'+server.address()?.port,origin='http://'+authority;
 if(req.headers.host!==authority||req.headers.origin&&req.headers.origin!==origin)
  return sendJson(res,403,{error:'LOCAL_ORIGIN_REQUIRED'});
 const url=(req.url||'/').split('?')[0];
 if(req.method==='GET'&&url==='/'){
  try{
   const html=fs.readFileSync(path.join(repoRoot,'ui','index.html'));
   res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});
   return res.end(html);
  }catch{return sendJson(res,404,{error:'VIEW_UNAVAILABLE'});}
 }
 if(req.method==='GET'&&url==='/api/state')return sendJson(res,200,getState());
 if(req.method==='POST'&&url.startsWith('/api/run/')){
  if(req.headers.origin!==origin||req.headers['content-type']?.split(';')[0]!=='application/json')
   return sendJson(res,403,{error:'SAME_ORIGIN_JSON_REQUIRED'});
  const name=url.slice('/api/run/'.length);
  if(!Object.hasOwn(presets,name))return sendJson(res,400,{error:'UNKNOWN_PRESET'});
  let root;
  try{
   root=requirePrivateOutputDirectory(process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT,
    {root:process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT});
  }catch{return sendJson(res,409,{error:'PRIVATE_OUTPUT_ROOT_REQUIRED'});}
  const [script,...args]=presets[name];
  const env={};
  for(const key of ['PATH','HOME','USERPROFILE','SystemRoot','SYSTEMROOT','TEMP','TMP','TMPDIR','LANG','LC_ALL'])
   if(typeof process.env[key]==='string')env[key]=process.env[key];
  env.QA_PRIVATE_LEGACY_OUTPUT_ROOT=root;
  try{
   execFileSync(process.execPath,[path.join(repoRoot,script),...args,'--out-dir',root],{
    cwd:repoRoot,env,stdio:['ignore','pipe','pipe'],timeout:600000,maxBuffer:16000000});
   return sendJson(res,200,{ok:true,preset:name,state:getState()});
  }catch(error){
   return sendJson(res,500,{ok:false,preset:name,exitCode:Number.isSafeInteger(error.status)?error.status:1,
    error:'PRESET_FAILED',state:getState()});
  }
 }
 return sendJson(res,404,{error:'NOT_FOUND'});
});
server.listen(port,host,()=>{
 console.log('QA Workstation Control Panel running at http://'+host+':'+server.address().port);
});
