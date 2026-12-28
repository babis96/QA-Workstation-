import fs from 'node:fs';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import {validSlug} from '../dashboard/report-contract.mjs';
import {assertClientArtifactValues} from './client-artifact-privacy.mjs';
import privatePath from './qbe-private-path.cjs';
import {privateArtifactDirectory} from './private-artifact-files.mjs';

const hash=b=>createHash('sha256').update(b).digest('hex');
function folder(root,slug,create=false){
 if(typeof root!=='string'||!path.isAbsolute(root)||!validSlug(slug))throw Error('DASHBOARD_SCOPE_INVALID');
 const base=privatePath.assertPrivatePath(root);
 if(create)fs.mkdirSync(base,{recursive:true,mode:0o700});
 if(!fs.existsSync(base))return null;
 privateArtifactDirectory(base);
 const dir=privatePath.assertPrivatePath(path.join(base,slug));
 if(create)fs.mkdirSync(dir,{recursive:true,mode:0o700});
 if(!fs.existsSync(dir))return null;
 return privateArtifactDirectory(dir);
}
function statFile(file,limit){
 try{
  const stat=fs.lstatSync(file);
  if(!stat.isFile()||stat.isSymbolicLink()||stat.nlink!==1||stat.size>limit||(stat.mode&0o077)!==0||
   (typeof process.getuid==='function'&&stat.uid!==process.getuid()))throw Error('DASHBOARD_FILE_INVALID');
  return stat;
 }catch(error){if(error.code==='ENOENT')return null;throw error;}
}
function readBytes(dir,name,limit){
 if(!dir)return null;
 const file=path.join(dir,name),before=statFile(file,limit);
 if(!before)return null;
 const fd=fs.openSync(file,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
 try{
  const after=fs.fstatSync(fd);
  if(!after.isFile()||after.nlink!==1||after.dev!==before.dev||after.ino!==before.ino||after.size>limit||(after.mode&0o077)!==0||
   (typeof process.getuid==='function'&&after.uid!==process.getuid()))
   throw Error('DASHBOARD_FILE_INVALID');
  const bytes=fs.readFileSync(fd);
  if(bytes.length>limit)throw Error('DASHBOARD_FILE_INVALID');
  return bytes;
 }finally{fs.closeSync(fd);}
}
function parse(bytes,fallback){
 if(!bytes)return fallback;
 try{return JSON.parse(bytes.toString('utf8'));}catch{throw Error('DASHBOARD_FILE_INVALID');}
}
function withLock(dir,fn){
 const file=path.join(dir,'.dashboard-records-lock.sqlite');
 statFile(file,10000000);
 const fd=fs.openSync(file,fs.constants.O_RDWR|fs.constants.O_CREAT|(fs.constants.O_NOFOLLOW||0),0o600);
 try{const s=fs.fstatSync(fd);if(!s.isFile()||s.nlink!==1)throw Error('DASHBOARD_FILE_INVALID');fs.fchmodSync(fd,0o600);}
 finally{fs.closeSync(fd);}
 let db,locked=false;
 try{
  db=new DatabaseSync(file);
  db.exec('PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS locks(id INTEGER PRIMARY KEY); BEGIN IMMEDIATE;');locked=true;
  for(const name of fs.readdirSync(dir)){
   if(!/^\.dashboard-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.tmp$/.test(name))continue;
   const candidate=path.join(dir,name);
   if(statFile(candidate,1000000))fs.unlinkSync(candidate);
  }
  const result=fn();db.exec('COMMIT');locked=false;return result;
 }finally{
  if(locked)try{db.exec('ROLLBACK');}catch{}
  db?.close();
 }
}
function atomicWrite(dir,name,value){
 const body=JSON.stringify(value,null,2)+'\n';
 const target=path.join(dir,name),temp=path.join(dir,'.dashboard-'+randomUUID()+'.tmp');
 statFile(target,1000000);
 try{
  const fd=fs.openSync(temp,'wx',0o600);
  try{fs.writeFileSync(fd,body);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  fs.renameSync(temp,target);
 }finally{fs.rmSync(temp,{force:true});}
}
function validatePlan(plan){
 if(!plan||!Number.isSafeInteger(plan.version)||plan.version<1||!Array.isArray(plan.checks)||plan.checks.length>500)
  throw Error('DASHBOARD_PLAN_INVALID');
 const ids=new Set();
 for(const check of plan.checks){
  if(!check||typeof check!=='object'||Array.isArray(check)||typeof check.id!=='string'||
   !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,99}$/.test(check.id)||ids.has(check.id))
   throw Error('DASHBOARD_PLAN_INVALID');
  ids.add(check.id);
 }
 if(Buffer.byteLength(JSON.stringify(plan))>900000)throw Error('DASHBOARD_PLAN_INVALID');
 assertClientArtifactValues(plan);return plan;
}
export function readDashboardClientConfig(root,slug){
 const dir=folder(root,slug),cfg=parse(readBytes(dir,'client-config.json',1000000),null);
 if(!cfg||cfg.slug!==slug)throw Error('DASHBOARD_CLIENT_NOT_FOUND');
 assertClientArtifactValues(cfg);
 return cfg;
}
export function readDashboardPlan(root,slug){
 const dir=folder(root,slug),raw=readBytes(dir,'test-plan.json',1000000);
 return raw?validatePlan(parse(raw)): {version:0,checks:[]};
}
export function saveDashboardPlan(root,slug,input){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>k!=='checks')||
  !Array.isArray(input.checks))throw Error('DASHBOARD_PLAN_INVALID');
 const dir=folder(root,slug);
 if(!dir)throw Error('DASHBOARD_CLIENT_NOT_FOUND');
 const cfg=parse(readBytes(dir,'client-config.json',1000000),null);
 if(!cfg||cfg.slug!==slug)throw Error('DASHBOARD_CLIENT_NOT_FOUND');
 return withLock(dir,()=>{
  const previous=readDashboardPlan(root,slug);
  const next=validatePlan({version:previous.version+1,updatedAt:new Date().toISOString(),checks:input.checks});
  atomicWrite(dir,'test-plan.json',next);return next;
 });
}
export function createDashboardDraft(root,input){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!['slug','name','baseUrl'].includes(k))||
  !validSlug(input.slug)||typeof input.baseUrl!=='string'||input.baseUrl.length>2048||
  (input.name!==undefined&&(typeof input.name!=='string'||input.name.length>200)))throw Error('DASHBOARD_DRAFT_INVALID');
 let url;
 try{url=new URL(input.baseUrl);}catch{throw Error('DASHBOARD_DRAFT_INVALID');}
 if(!['http:','https:'].includes(url.protocol)||url.username||url.password||url.search||url.hash)
  throw Error('DASHBOARD_DRAFT_INVALID');
 const name=(input.name||input.slug).trim();
 if(!name)throw Error('DASHBOARD_DRAFT_INVALID');
 const cfg={slug:input.slug,name,baseUrl:input.baseUrl.replace(/\/+$/,''),createdAt:new Date().toISOString(),
  mode:'readonly',state:'draft',executionAuthorized:false,hasApprovedPlan:false,includeHygiene:false};
 assertClientArtifactValues(cfg);
 const dir=folder(root,input.slug,true);
 return withLock(dir,()=>{
  if(readBytes(dir,'client-config.json',1000000))throw Error('DASHBOARD_CLIENT_EXISTS');
  atomicWrite(dir,'client-config.json',cfg);return cfg;
 });
}
export function readDashboardHistory(root,slug){
 const bytes=readBytes(folder(root,slug),'history.json',16000000),history=parse(bytes,[]);
 if(!Array.isArray(history))throw Error('DASHBOARD_FILE_INVALID');
 assertClientArtifactValues(history);return history;
}
export function dashboardManifest(root,slug){
 const dir=folder(root,slug),plan=readBytes(dir,'test-plan.json',1000000),
  historyBytes=readBytes(dir,'history.json',16000000),history=readDashboardHistory(root,slug);
 if(plan)validatePlan(parse(plan));
 const manifest={tenantSlug:slug,generatedAt:new Date().toISOString(),planHash:plan?hash(plan):null,
  historyHash:historyBytes?hash(historyBytes):null,historyCount:history.length,latestEntry:history.at(-1)??null};
 return {...manifest,manifestHash:hash(JSON.stringify(manifest))};
}
