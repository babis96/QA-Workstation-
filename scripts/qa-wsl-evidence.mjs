#!/usr/bin/env node
// Collect machine observations. This command never certifies a checkpoint.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {auditRuntime} from '../lib/runtime-preflight.mjs';
import drill from '../lib/qbe-recovery-drill.cjs';

const sourceRoot=fs.realpathSync(fileURLToPath(new URL('..',import.meta.url)));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const lockHash=root=>sha(fs.readFileSync(path.join(root,'package-lock.json')));
function command(exe,args,options={}){
 const r=spawnSync(exe,args,{encoding:'utf8',timeout:15000,maxBuffer:1000000,...options});
 if(r.error||r.signal||r.status!==0)throw Error('COMMAND_FAILED');
 return r.stdout.trim();
}
function git(root,...args){return command('git',['--no-replace-objects','-C',root,...args]);}
function cleanNode(root,home){
 const script=path.join(root,'scripts','qa-node.sh');
 const options={env:{HOME:home,PATH:'/usr/bin:/bin',LANG:'C.UTF-8'}};
 const shell=args=>command('/usr/bin/bash',['--noprofile','--norc',script,...args],options);
 const selected=shell(['--resolve']);
 const version=shell(['-p','process.versions.node']);
 if(!/^24\.\d+\.\d+$/.test(version)||fs.realpathSync(selected)!==fs.realpathSync(process.execPath))
  throw Error('NODE_RESOLUTION_MISMATCH');
 return {version,selected:fs.realpathSync(selected)};
}
const browserFailureCodes=new Set(['BROWSER_SYSTEM_LIBRARIES_MISSING','BROWSER_BINARY_MISSING',
 'BROWSER_TIMEOUT','BROWSER_LAUNCH_FAILED','BROWSER_PAGE_FAILED','BROWSER_CLOSE_FAILED']);
export function classifyBrowserFailure(error,stage='launch'){
 if(stage==='close')return 'BROWSER_CLOSE_FAILED';
 const message=String(error?.message||'');
 if(/host system is missing dependencies|missing libraries|error while loading shared libraries|cannot open shared object file/i.test(message))
  return 'BROWSER_SYSTEM_LIBRARIES_MISSING';
 if(/executable (?:does not|doesn.t) exist|browser executable.*not found|ENOENT/i.test(message))
  return 'BROWSER_BINARY_MISSING';
 if(/timeout|timed out/i.test(message))return 'BROWSER_TIMEOUT';
 return stage==='page'?'BROWSER_PAGE_FAILED':'BROWSER_LAUNCH_FAILED';
}
async function browserChecks(root){
 const require=createRequire(path.join(root,'package.json'));
 const playwright=require('playwright');
 const states={},diagnostics={};
 for(const name of ['chromium','firefox','webkit']){
  let browser,stage='launch';
  try{
   browser=await playwright[name].launch({headless:true,timeout:15000});
   stage='page';
   const page=await browser.newPage();
   await page.goto('about:blank',{timeout:5000});
   states[name]='PASS';
  }catch(error){states[name]='FAIL';diagnostics[name]=classifyBrowserFailure(error,stage);}
  finally{
   if(browser)try{await browser.close();}catch{
    states[name]='FAIL';diagnostics[name]='BROWSER_CLOSE_FAILED';
   }
  }
 }
 return {states,diagnostics};
}
export async function collectWslEvidence({mode,root=sourceRoot,runtimeRoot=root,home=process.env.HOME,
 release=os.release(),platform=process.platform,audit=auditRuntime,launch=browserChecks,
 recover=drill.runRecoveryDrill,resolve=cleanNode}={}){
 if(!['wsl','local'].includes(mode))throw Error('MODE_REQUIRED');
 const wsl=platform==='linux'&&drill.isWslKernel(release);
 const report={schema:'qa-runtime-observation-v1',scope:mode==='wsl'?'actual-wsl':'local-fixture',
  status:'INCOMPLETE',checkpointCertification:'NOT_PERFORMED',wslKernelDetected:wsl,
  source:null,checks:{cleanShell:'NOT_RUN',runtime:'NOT_RUN',browsers:'NOT_RUN',recovery:'NOT_RUN'},issues:[]};
 if(platform!=='linux'||(mode==='wsl'&&!wsl)||!process.versions.node.startsWith('24.')){
  report.issues.push('LINUX_NODE24_AND_REQUESTED_KERNEL_REQUIRED');return report;
 }
 try{
  root=fs.realpathSync(root);runtimeRoot=fs.realpathSync(runtimeRoot);
  const commit=git(root,'rev-parse','HEAD'),tree=git(root,'rev-parse','HEAD^{tree}');
  const clean=git(root,'status','--porcelain','--untracked-files=normal')==='';
  if(!/^[a-f0-9]{40}$/.test(commit)||!/^[a-f0-9]{40}$/.test(tree))throw Error('SOURCE_INVALID');
  report.source={commit,tree,clean,lockSha256:lockHash(root)};
  if(mode==='wsl'&&!clean)report.issues.push('SOURCE_WORKTREE_NOT_CLEAN');
  if(lockHash(runtimeRoot)!==report.source.lockSha256)throw Error('RUNTIME_LOCK_MISMATCH');
 }catch{report.issues.push('SOURCE_OR_RUNTIME_ROOT_INVALID');return report;}
 try{
  if(typeof home!=='string'||!path.isAbsolute(home))throw Error('HOME_REQUIRED');
  const first=resolve(root,home),second=resolve(root,home);
  if(first.selected!==second.selected||first.version!==second.version)throw Error('NODE_RESOLUTION_CHANGED');
  report.checks.cleanShell={status:'PASS',version:first.version,repeated:true};
 }catch{report.checks.cleanShell='FAIL';report.issues.push('CLEAN_SHELL_FAILED');}
 try{
  const result=audit({root:runtimeRoot});
  report.checks.runtime={status:result.ready?'PASS':'FAIL',node:result.node,
   npm:result.npm,lock:result.lock,playwrightVersion:result.playwright?.installed??null,
   pdfTools:result.pdfTools,notoSans:result.notoSans,issues:result.issues,warnings:result.warnings};
  if(!result.ready)report.issues.push('RUNTIME_PREFLIGHT_FAILED');
 }catch{report.checks.runtime='FAIL';report.issues.push('RUNTIME_PREFLIGHT_FAILED');}
 try{
  const observation=await launch(runtimeRoot),results=observation.states??observation;
  report.checks.browsers=results;
  if(observation.diagnostics){
   report.checks.browserDiagnostics=Object.fromEntries(['chromium','firefox','webkit']
    .filter(n=>results[n]==='FAIL')
    .map(n=>[n,browserFailureCodes.has(observation.diagnostics[n])?observation.diagnostics[n]:'BROWSER_LAUNCH_FAILED']));
  }
  if(!['chromium','firefox','webkit'].every(n=>results[n]==='PASS'))report.issues.push('BROWSER_LAUNCH_FAILED');
 }catch{report.checks.browsers='FAIL';report.issues.push('BROWSER_LAUNCH_FAILED');}
 try{
  const result=await recover({mode});
  const required=['cleanShellRepeated','onlineBackupDuringWrite','writerKilled','restartRolledBackUncommitted',
   'trustedHashRequired','tenantSetRequired','restoreWithoutOverwrite','restoredTenantIsolation'];
  if(result.wslKernelDetected!==wsl||!required.every(n=>result.checks?.[n]===true)||
   !/^[a-f0-9]{64}$/.test(result.backupSha256)||!/^[a-f0-9]{64}$/.test(result.restoredSha256))
   throw Error('RECOVERY_RESULT_INVALID');
  report.checks.recovery={status:'PASS',checks:result.checks,backupSha256:result.backupSha256,
   restoredSha256:result.restoredSha256};
 }catch{report.checks.recovery='FAIL';report.issues.push('RECOVERY_DRILL_FAILED');}
 if(!report.issues.length)report.status=mode==='wsl'?'WSL_OBSERVED':'LOCAL_PASS';
 return report;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 if(!['--wsl','--local'].includes(args[0])||!(args.length===1||(args.length===3&&args[1]==='--runtime-root'&&path.isAbsolute(args[2])))){
  console.error('Usage: node scripts/qa-wsl-evidence.mjs --wsl|--local [--runtime-root ABSOLUTE_PATH]');
  process.exitCode=2;
 }else{
  const result=await collectWslEvidence({mode:args[0].slice(2),runtimeRoot:args[2]||sourceRoot});
  console.log(JSON.stringify(result,null,2));
  if(!['WSL_OBSERVED','LOCAL_PASS'].includes(result.status))process.exitCode=2;
 }
}
