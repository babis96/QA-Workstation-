import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {privateArtifactDirectory,readPrivateArtifact,writePrivateArtifact,acquirePrivateArtifactLock} from './private-artifact-files.mjs';
import {runPublicAudit} from './public-readonly-audit.mjs';

const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const statuses=['RUNNING','PASS','FAIL','INCOMPLETE'];
export function createPublicAuditStore({engDir,fetcher}={}){
 function directory(){
  if(!engDir||!path.isAbsolute(engDir))throw Error('PRIVATE_STORAGE_REQUIRED');
  const root=privateArtifactDirectory(engDir);
  return privateArtifactDirectory(path.join(root,'.dashboard-public-audits'),{create:true});
 }
 function read(dir,id){
  if(!uuid.test(id))throw Error('PUBLIC_AUDIT_INVALID');
  const b=readPrivateArtifact(path.join(dir,id+'.json'),256000);
  if(!b)throw Error('PUBLIC_AUDIT_MISSING');
  const r=JSON.parse(b.toString('utf8'));
  if(r.version!==1||r.id!==id||!statuses.includes(r.status)||!Number.isFinite(Date.parse(r.createdAt)))
   throw Error('PUBLIC_AUDIT_REVIEW_REQUIRED');
  return r;
 }
 function save(dir,r){writePrivateArtifact(path.join(dir,r.id+'.json'),Buffer.from(JSON.stringify(r)+'\n'));}
 function records(dir){
  const files=fs.readdirSync(dir).filter(n=>n.endsWith('.json'));
  if(files.length>5000)throw Error('PUBLIC_AUDIT_REVIEW_REQUIRED');
  return files.map(n=>read(dir,n.slice(0,-5))).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
 }
 function list(){
  const dir=directory();let lock;
  try{lock=acquirePrivateArtifactLock(path.join(dir,'.execution.lock'));}
  catch(e){if(e.message!=='PRIVATE_ARTIFACT_BUSY')throw e;}
  try{
   const rows=records(dir);
   if(lock)for(const r of rows)if(r.status==='RUNNING'){
    r.status='INCOMPLETE';r.result={version:1,scope:'public-read-only',status:'INCOMPLETE',pages:[],releaseAuthorized:false,certification:'NOT_PERFORMED'};
    save(dir,r);
   }
   return rows.slice(0,20);
  }finally{lock?.release();}
 }
 async function start(){
  const dir=directory(),lock=acquirePrivateArtifactLock(path.join(dir,'.execution.lock'));
  try{
   const rows=records(dir),now=Date.now();
   if(rows[0]&&now-Date.parse(rows[0].createdAt)<60000)throw Error('RATE_LIMIT_60_SECONDS');
   const r={version:1,id:randomUUID(),createdAt:new Date(now).toISOString(),status:'RUNNING',result:{}};
   save(dir,r);
   try{r.result=await runPublicAudit(fetcher);r.status=r.result.status;}
   catch{
    r.status='INCOMPLETE';r.result={version:1,scope:'public-read-only',status:'INCOMPLETE',pages:[],releaseAuthorized:false,certification:'NOT_PERFORMED'};
   }
   save(dir,r);return r;
  }finally{lock.release();}
 }
 return {list,start};
}
