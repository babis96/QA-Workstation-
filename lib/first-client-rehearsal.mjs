// Local synthetic rehearsal only. No operation here can authorize a client.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync,execFileSync} from 'node:child_process';
import {createHmac,randomBytes,randomUUID,timingSafeEqual} from 'node:crypto';
import {auditRuntime} from './runtime-preflight.mjs';
import {digest,sourceDigest,verifySuiteTap} from './product-gate-verifier.mjs';
import {verifyProductAttestation} from './product-gate-attestation.mjs';
import {privateArtifactDirectory,readPrivateArtifact,writePrivateArtifact,acquirePrivateArtifactLock} from './private-artifact-files.mjs';
import {assertClientArtifactText} from './client-artifact-privacy.mjs';

const fail=code=>{throw Error(code);};
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const uuid=s=>typeof s==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(s);
const ids=['intake-and-consent','authorization-safety','mandatory-product-gates'];
const mac=(key,body)=>{if(!Buffer.isBuffer(key)||key.length!==32)fail('REHEARSAL_KEY_INVALID');
 return createHmac('sha256',key).update(JSON.stringify(body)).digest('hex');};
export function sealRehearsalCheckpoint(key,body){return {body,mac:mac(key,body)};}
export function verifyRehearsalCheckpoint(key,record,identity){
 if(!record||!record.body||!hex(record.mac)||!timingSafeEqual(Buffer.from(record.mac,'hex'),Buffer.from(mac(key,record.body),'hex')))
  fail('REHEARSAL_CHECKPOINT_INVALID');
 const b=record.body;
 if(b.version!==1||JSON.stringify(b.identity)!==JSON.stringify(identity)||!Array.isArray(b.steps)||
  b.steps.length>ids.length||b.steps.some((s,i)=>s.id!==ids[i]))fail('REHEARSAL_SOURCE_CHANGED');
 return b;
}
function git(root,...args){return execFileSync('git',['-C',root,...args],{encoding:'utf8',stdio:['ignore','pipe','pipe'],timeout:30000}).trim();}
function identityOf(root){
 if(git(root,'status','--porcelain','--untracked-files=normal'))fail('REHEARSAL_CLEAN_CHECKOUT_REQUIRED');
 const commit=git(root,'rev-parse','HEAD'),tree=git(root,'rev-parse','HEAD^{tree}');
 if(!/^[a-f0-9]{40}$/.test(commit)||!/^[a-f0-9]{40}$/.test(tree))fail('REHEARSAL_GIT_INVALID');
 return {commit,tree,sourceSha:sourceDigest(root),
  manifestSha:digest(fs.readFileSync(path.join(root,'config/product-mandatory-gates.json'))),
  rehearsalSha:digest(fs.readFileSync(path.join(root,'config/first-client-rehearsal.json')))};
}
function readPlan(root){
 const plan=JSON.parse(fs.readFileSync(path.join(root,'config/first-client-rehearsal.json'),'utf8'));
 if(plan.version!==1||!Array.isArray(plan.groups)||plan.groups.length!==2||
  plan.groups.some((g,i)=>g.id!==ids[i]||!Array.isArray(g.suites)||!g.suites.length))fail('REHEARSAL_PLAN_INVALID');
 for(const g of plan.groups)for(const s of g.suites){
  if(!/^(?:tests|scripts)\/(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+\.(?:test|node)\.(?:mjs|cjs)$/.test(s.file)||
   s.file.split('/').includes('..')||!hex(s.sha256)||!Array.isArray(s.requiredNames)||!s.requiredNames.length||
   digest(fs.readFileSync(path.join(root,s.file)))!==s.sha256)fail('REHEARSAL_SUITE_CHANGED');
 }
 return plan;
}
function runSuite(root,suite,directory){
 const env={...process.env};delete env.NODE_TEST_CONTEXT;
 const r=spawnSync(process.execPath,['--test','--test-reporter=tap','--test-concurrency=1',suite.file],
  {cwd:root,env,encoding:'utf8',timeout:1800000,maxBuffer:32*1024*1024});
 if(r.status!==0||r.error||r.signal)fail('REHEARSAL_SUITE_FAILED');
 const tap=r.stdout||'';verifySuiteTap(tap,suite.requiredNames);assertClientArtifactText(tap);
 const name=randomUUID()+'.tap';writePrivateArtifact(path.join(directory,name),Buffer.from(tap));
 return {file:suite.file,tap:name,sha256:digest(tap)};
}
function checkSuite(root,directory,record,suite){
 if(record?.file!==suite.file||typeof record.tap!=='string'||!record.tap.endsWith('.tap')||
  !uuid(record.tap.slice(0,-4))||!hex(record.sha256))fail('REHEARSAL_RECEIPT_INVALID');
 const bytes=readPrivateArtifact(path.join(directory,record.tap),32*1024*1024);
 if(!bytes||digest(bytes)!==record.sha256)fail('REHEARSAL_RECEIPT_CHANGED');
 verifySuiteTap(bytes.toString('utf8'),suite.requiredNames);
}
function checkStep(root,directory,step,plan,identity,index){
 if(step.id!==ids[index])fail('REHEARSAL_RECEIPT_INVALID');
 if(index<2){
  if(!Array.isArray(step.suites)||step.suites.length!==plan.groups[index].suites.length)fail('REHEARSAL_RECEIPT_INVALID');
  step.suites.forEach((s,i)=>checkSuite(root,directory,s,plan.groups[index].suites[i]));
 }else{
  if(typeof step.directory!=='string'||!step.directory.startsWith('product-')||!uuid(step.directory.slice(8))||!hex(step.receiptSha))
   fail('REHEARSAL_RECEIPT_INVALID');
  verifyProductAttestation({root,directory:path.join(directory,step.directory),manifestSha:identity.manifestSha,
   sourceSha:identity.sourceSha,receiptSha:step.receiptSha});
 }
}
export function runFirstClientRehearsal({root=process.cwd(),directory,resume=false}={}){
 root=fs.realpathSync(root);
 if(typeof directory!=='string'||!path.isAbsolute(directory))fail('REHEARSAL_PRIVATE_DIRECTORY_REQUIRED');
 directory=privateArtifactDirectory(directory);
 const identity=identityOf(root),plan=readPlan(root),runtime=auditRuntime({root});
 if(!runtime.ready)return {state:'BLOCKED',reason:'RUNTIME_INCOMPLETE',issues:runtime.issues,releaseAuthorized:false};
 const lock=acquirePrivateArtifactLock(path.join(directory,'.rehearsal.lock'));
 try{
  const keyFile=path.join(directory,'rehearsal.key'),checkpoint=path.join(directory,'checkpoint.json');
  let key,body;
  if(resume){
   key=readPrivateArtifact(keyFile,32);const bytes=readPrivateArtifact(checkpoint,1000000);
   if(!key||key.length!==32||!bytes)fail('REHEARSAL_CHECKPOINT_REQUIRED');
   body=verifyRehearsalCheckpoint(key,JSON.parse(bytes.toString('utf8')),identity);
   body.steps.forEach((s,i)=>checkStep(root,directory,s,plan,identity,i));
  }else{
   if(fs.readdirSync(directory).some(n=>n!=='.rehearsal.lock'))fail('REHEARSAL_DIRECTORY_NOT_EMPTY');
   key=randomBytes(32);writePrivateArtifact(keyFile,key);
   body={version:1,identity,steps:[]};
   writePrivateArtifact(checkpoint,Buffer.from(JSON.stringify(sealRehearsalCheckpoint(key,body))));
  }
  for(let i=body.steps.length;i<ids.length;i++){
   let step;
   if(i<2)step={id:ids[i],suites:plan.groups[i].suites.map(s=>runSuite(root,s,directory))};
   else{
    const name='product-'+randomUUID(),out=path.join(directory,name);
    const r=spawnSync(process.execPath,['scripts/verify-product-gates.mjs',identity.manifestSha,identity.sourceSha,out],
     {cwd:root,env:process.env,encoding:'utf8',timeout:7200000,maxBuffer:32*1024*1024});
    if(r.status!==0||r.error||r.signal)fail('REHEARSAL_PRODUCT_GATES_FAILED');
    const receipt=readPrivateArtifact(path.join(out,'receipt.json'),16000000);
    if(!receipt)fail('REHEARSAL_PRODUCT_RECEIPT_MISSING');
    step={id:ids[i],directory:name,receiptSha:digest(receipt)};
   }
   if(JSON.stringify(identityOf(root))!==JSON.stringify(identity))fail('REHEARSAL_SOURCE_CHANGED');
   checkStep(root,directory,step,plan,identity,i);
   body.steps.push(step);
   writePrivateArtifact(checkpoint,Buffer.from(JSON.stringify(sealRehearsalCheckpoint(key,body))));
  }
  return {state:'LAB_REHEARSAL_PASSED',commit:identity.commit,completed:ids,releaseAuthorized:false};
 }finally{lock.release();}
}
