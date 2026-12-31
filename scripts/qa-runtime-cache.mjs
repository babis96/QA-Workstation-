#!/usr/bin/env node
// Build an isolated runtime once, then verify it offline against a separately retained hash.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {parseArgs} from 'node:util';
import {privateCacheDirectory,createCacheManifest,verifyCacheManifest,sha} from '../lib/qa-runtime-cache.mjs';
import privatePath from '../lib/qbe-private-path.cjs';
const source=fileURLToPath(new URL('../',import.meta.url));
function run(exe,args,cwd,env){
 const r=spawnSync(exe,args,{cwd,env,encoding:'utf8',timeout:900000,maxBuffer:16000000});
 if(r.error||r.signal||r.status!==0)throw Error('RUNTIME_COMMAND_FAILED');
 return r.stdout;
}
let stage,lock;
try{
 const {values,positionals}=parseArgs({allowPositionals:true,options:{
  root:{type:'string'},name:{type:'string'},download:{type:'boolean'},'browser-source':{type:'string'},
  'manifest-sha256':{type:'string'}
 }});
 const [command]=positionals;
 if(positionals.length!==1||!['prepare','verify'].includes(command)||!values.root||
  !values.name||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(values.name)||process.platform!=='linux'||
  process.versions.node.split('.')[0]!=='24')throw Error('USAGE');
 const root=privateCacheDirectory(values.root),destination=path.join(root,values.name);
 if(command==='verify'){
  const integrity=verifyCacheManifest(destination,values['manifest-sha256']);
  for(const f of ['package.json','package-lock.json'])
   if(!fs.readFileSync(path.join(source,f)).equals(fs.readFileSync(path.join(destination,f))))throw Error('RUNTIME_LOCK_MISMATCH');
  const env={...process.env,PLAYWRIGHT_BROWSERS_PATH:path.join(destination,'browsers')};
  const probe=JSON.parse(run(process.execPath,[path.join(source,'scripts/qa-runtime-probe.mjs'),destination],source,env));
  console.log(JSON.stringify({integrity,probe},null,2));
 }else{
  if(values['manifest-sha256']||Boolean(values.download)===Boolean(values['browser-source']))throw Error('USAGE');
  const lockPath=path.join(root,'.'+values.name+'.lock');fs.mkdirSync(lockPath,{mode:0o700});lock=lockPath;
  if(fs.existsSync(destination))throw Error('RUNTIME_DESTINATION_EXISTS');
  stage=fs.mkdtempSync(path.join(root,'.runtime-stage-'));
  for(const f of ['package.json','package-lock.json'])fs.copyFileSync(path.join(source,f),path.join(stage,f));
  const browsers=path.join(stage,'browsers');
  const env={...process.env,PLAYWRIGHT_BROWSERS_PATH:browsers};
  run('npm',['ci','--ignore-scripts','--no-audit','--no-fund',...(values.download?[]:['--offline'])],stage,env);
  if(values.download){
   run(process.execPath,[path.join(stage,'node_modules/playwright/cli.js'),'install','chromium','firefox','webkit'],stage,env);
  }else{
   const from=privatePath.assertPrivatePath(values['browser-source']);
   if(!fs.statSync(from).isDirectory())throw Error('BROWSER_SOURCE_INVALID');
   fs.cpSync(from,browsers,{recursive:true,verbatimSymlinks:true,
    filter:p=>path.basename(p)!=='.links'});
  }
  const probe=JSON.parse(run(process.execPath,[path.join(source,'scripts/qa-runtime-probe.mjs'),stage],source,env));
  if(probe.status!=='LOCAL_PASS')throw Error('RUNTIME_PROBE_INCOMPLETE');
  const manifest=Buffer.from(JSON.stringify(createCacheManifest(stage))+'\n');
  fs.writeFileSync(path.join(stage,'manifest.json'),manifest,{flag:'wx',mode:0o600});
  fs.renameSync(stage,destination);stage=undefined;
  console.log(JSON.stringify({status:'PREPARED_LOCAL',manifestSha256:sha(manifest),scope:'synthetic-local'}));
 }
}catch(e){
 console.error(/^[A-Z_]+$/.test(e.message)?e.message:'RUNTIME_CACHE_FAILED');
 process.exitCode=2;
}finally{
 if(stage)fs.rmSync(stage,{recursive:true,force:true});
 if(lock)try{fs.rmdirSync(lock);}catch{}
}
