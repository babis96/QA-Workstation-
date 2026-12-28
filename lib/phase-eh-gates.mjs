import fs from 'node:fs';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {spawn,spawnSync} from 'node:child_process';
import {privateArtifactDirectory,readPrivateArtifact} from './private-artifact-files.mjs';
import {assertClientArtifactText,assertClientArtifactValues} from './client-artifact-privacy.mjs';
export const decisions=[
 ...Array.from({length:7},(_,i)=>'E-'+String(i+1).padStart(2,'0')),
 ...Array.from({length:8},(_,i)=>'F-'+String(i+1).padStart(2,'0')),
 ...Array.from({length:10},(_,i)=>'G-'+String(i+1).padStart(2,'0')),
 ...Array.from({length:8},(_,i)=>'H-'+String(i+1).padStart(2,'0'))
];
export const sha=value=>createHash('sha256').update(value).digest('hex');
export function sourceManifest(root,omit=[]){
 const result=[],excluded=new Set(['.git','node_modules','artifacts','test-results','playwright-report','__pycache__']);
 const omitted=new Set(omit.map(p=>path.resolve(p)));
 function visit(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
  if(excluded.has(e.name)||e.name.startsWith('.qa-'))continue;
  const full=path.join(dir,e.name),relative=path.relative(root,full).split(path.sep).join('/');
  if(omitted.has(path.resolve(full)))continue;
  if(e.isDirectory())visit(full);
  else if(e.isSymbolicLink())throw Error('SOURCE_SYMLINK_'+relative);
  else if(e.isFile()&&/\.(?:mjs|cjs|js|ts|tsx|json|css|html|py|sh|php|htaccess|png|lock)$/.test(e.name))result.push({path:relative,sha256:sha(fs.readFileSync(full))});
 }}
 visit(root);return result;
}
export function inspectTap(tap,required=decisions){
 if(typeof tap!=='string')throw Error('INVALID_TAP');
 const totals={};for(const k of ['tests','pass','fail','cancelled','skipped','todo']){
  const a=[...tap.matchAll(new RegExp('^# '+k+' (\\d+)\\s*$','gm'))];
  if(a.length!==1)throw Error('INVALID_TAP_SUMMARY_'+k);
  totals[k]=Number(a[0][1]);
 }
 if(!totals.tests||totals.pass!==totals.tests||totals.fail||totals.cancelled||totals.skipped||totals.todo)throw Error('INCOMPLETE_TESTS');
 const ids=[...tap.matchAll(/^ok \d+ - ((?:E|F|G|H)-\d{2})\b[^\n]*$/gm)].map(m=>m[1]);
 if(new Set(ids).size!==ids.length||required.some(id=>!ids.includes(id))||ids.some(id=>!decisions.includes(id)))throw Error('MISSING_OR_DUPLICATE_DECISION');
 return {totals,ids};
}
function prepareDirectory(directory){
 if(typeof directory!=='string'||!path.isAbsolute(directory))throw Error('CERTIFICATION_PRIVATE_DIRECTORY_REQUIRED');
 privateArtifactDirectory(path.dirname(directory));
 privateArtifactDirectory(directory,{create:true});
 if(fs.readdirSync(directory).length)throw Error('CERTIFICATION_DIRECTORY_NOT_EMPTY');
}
export function runCertification({root=process.cwd(),directory,files,required=decisions,env=process.env}){
 if(!directory||!Array.isArray(files)||!files.length)throw Error('INVALID_CERTIFICATION');
 prepareDirectory(directory);
 const childEnv={...env};delete childEnv.NODE_TEST_CONTEXT;
 const r=spawnSync(process.execPath,['--test','--test-reporter=tap','--test-concurrency=1',...files],{
  cwd:root,env:childEnv,encoding:'utf8',timeout:1800000,maxBuffer:32*1024*1024
 });
 return finishCertification({root,directory,files,required,status:r.status,error:r.error||r.signal, tap:r.stdout||'',stderr:r.stderr||''});
}
function finishCertification({root,directory,files,required,status,error,tap,stderr}){
 privateArtifactDirectory(directory);
 assertClientArtifactText(tap);assertClientArtifactText(stderr);
 fs.writeFileSync(path.join(directory,'suite.tap'),tap,{mode:0o600,flag:'wx'});
 fs.writeFileSync(path.join(directory,'stderr.log'),stderr,{mode:0o600,flag:'wx'});
 if(status!==0||error)throw Error('SUITE_FAILED: '+(error?.message||error||status));
 const summary=inspectTap(tap,required);
 const receipt={version:1,nonce:randomUUID(),files,required,summary,tapSha256:sha(tap),stderrSha256:sha(stderr),
  sources:sourceManifest(root,[directory])};
 assertClientArtifactValues(receipt);
 fs.writeFileSync(path.join(directory,'receipt.json'),JSON.stringify(receipt,null,2),{mode:0o600,flag:'wx'});
 return receipt;
}
export async function runCertificationLive({root=process.cwd(),directory,files,required=decisions,env=process.env,onDecision}){
 if(!directory||!Array.isArray(files)||!files.length)throw Error('INVALID_CERTIFICATION');
 prepareDirectory(directory);
 const childEnv={...env};delete childEnv.NODE_TEST_CONTEXT;
 const child=spawn(process.execPath,['--test','--test-reporter=tap','--test-concurrency=1',...files],{cwd:root,env:childEnv});
 let tap='',stderr='',pending='',error=null;const passed=new Set();
 const timer=setTimeout(()=>{error=Error('SUITE_TIMEOUT');child.kill('SIGKILL');},1800000);
 child.stdout.setEncoding('utf8');child.stderr.setEncoding('utf8');
 child.stdout.on('data',chunk=>{
  tap+=chunk;pending+=chunk;
  const lines=pending.split('\n');pending=lines.pop();
  for(const line of lines){
   const m=/^ok \d+ - ((?:E|F|G|H)-\d{2})\b/.exec(line);
   if(m&&required.includes(m[1])&&!passed.has(m[1])&&!/# (?:SKIP|TODO)/i.test(line)){
    passed.add(m[1]);onDecision?.({id:m[1],completed:passed.size,total:required.length,percent:Math.round(passed.size/required.length*100)});
   }
  }
  if(tap.length>32*1024*1024){error=Error('SUITE_OUTPUT_LIMIT');child.kill('SIGKILL');}
 });
 child.stderr.on('data',chunk=>{stderr+=chunk;if(stderr.length>32*1024*1024){error=Error('SUITE_OUTPUT_LIMIT');child.kill('SIGKILL');}});
 const status=await new Promise(resolve=>{child.once('error',e=>{error=e;});child.once('close',code=>resolve(code));});
 clearTimeout(timer);
 return finishCertification({root,directory,files,required,status,error,tap,stderr});
}
// Recalculate evidence independently of the test process and the receipt's totals.
export function verifyCertification(directory,root=process.cwd(),required=decisions){
 privateArtifactDirectory(directory);
 const read=n=>{const bytes=readPrivateArtifact(path.join(directory,n),32000000);if(!bytes)throw Error('RECEIPT_MISSING');return bytes;};
 const receipt=JSON.parse(read('receipt.json')),tap=read('suite.tap'),stderr=read('stderr.log');
 if(receipt.version!==1||!receipt.nonce||receipt.tapSha256!==sha(tap)||receipt.stderrSha256!==sha(stderr))throw Error('RECEIPT_MISMATCH');
 if(JSON.stringify(receipt.required)!==JSON.stringify(required))throw Error('REQUIRED_GATES_CHANGED');
 const actual=inspectTap(tap.toString(),required);
 if(JSON.stringify(actual)!==JSON.stringify(receipt.summary))throw Error('SUMMARY_MISMATCH');
 if(!Array.isArray(receipt.sources)||JSON.stringify(receipt.sources)!==JSON.stringify(sourceManifest(root,[directory])))throw Error('SOURCE_CHANGED');
 return actual;
}
