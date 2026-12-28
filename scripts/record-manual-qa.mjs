import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import {validSlug} from '../dashboard/report-contract.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {privateArtifactDirectory} from '../lib/private-artifact-files.mjs';

export const MANUAL_QA_BODY_LIMIT=16384;
export function manualQaRequestStatus(headers){
 const host=headers?.host,origin=headers?.origin,site=headers?.['sec-fetch-site'];
 if(typeof host!=='string'||!/^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/i.test(host))
  return 403;
 let local;
 try{local=new URL('http://'+host).origin;}catch{return 403;}
 if((origin!==undefined&&origin!==local)||(site!==undefined&&!['same-origin','none'].includes(site)))return 403;
 if(typeof headers['content-type']!=='string'||
  headers['content-type'].split(';')[0].trim().toLowerCase()!=='application/json')return 415;
 const length=headers['content-length'];
 if(length!==undefined&&(!/^\d+$/.test(length)||Number(length)>MANUAL_QA_BODY_LIMIT))return 413;
 return 0;
}
function directory(root,slug){
 if(typeof root!=='string'||!path.isAbsolute(root)||!validSlug(slug))throw Error('MANUAL_QA_SCOPE_INVALID');
 const base=privateArtifactDirectory(root);
 const dir=path.join(base,slug);
 return privateArtifactDirectory(dir,{create:true});
}
function readHistory(file){
 let fd;
 try{
  const before=fs.lstatSync(file);
  if(!before.isFile()||before.isSymbolicLink()||before.nlink!==1||before.size>16000000||
   (before.mode&0o077)!==0||(typeof process.getuid==='function'&&before.uid!==process.getuid()))
   throw Error('MANUAL_QA_HISTORY_INVALID');
  fd=fs.openSync(file,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
  const actual=fs.fstatSync(fd);
  if(!actual.isFile()||actual.nlink!==1||actual.dev!==before.dev||actual.ino!==before.ino||actual.size>16000000||
   (actual.mode&0o077)!==0||(typeof process.getuid==='function'&&actual.uid!==process.getuid()))
   throw Error('MANUAL_QA_HISTORY_INVALID');
  const history=JSON.parse(fs.readFileSync(fd,'utf8'));
  if(!Array.isArray(history)||history.length>=10000)throw Error('MANUAL_QA_HISTORY_INVALID');
  assertClientArtifactValues(history);return history;
 }catch(error){if(error.code==='ENOENT')return [];throw error;}
 finally{if(fd!==undefined)fs.closeSync(fd);}
}
export function recordManualQa(root,slug,item){
 if(!item||typeof item!=='object'||Array.isArray(item)||
  Object.keys(item).some(k=>!['id','status','note','tester'].includes(k))||
  typeof item.id!=='string'||!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,99}$/.test(item.id)||
  !['PASS','FAIL','WARN','BLOCKED'].includes(item.status)||
  (item.note!==undefined&&(typeof item.note!=='string'||item.note.length>4000))||
  (item.tester!==undefined&&(typeof item.tester!=='string'||!item.tester.trim()||item.tester.length>100)))
  throw Error('MANUAL_QA_INVALID');
 const entry={type:'MANUAL_QA',id:item.id,status:item.status,note:item.note||'',
  tester:item.tester||'operator',recordedAt:new Date().toISOString()};
 assertClientArtifactValues(entry);
 const dir=directory(root,slug),file=path.join(dir,'history.json'),lock=path.join(dir,'.manual-qa-lock.sqlite');
 // SQLite releases its process lock on termination, including SIGKILL.
 try{
  const stat=fs.lstatSync(lock);
  if(!stat.isFile()||stat.isSymbolicLink()||stat.nlink!==1||(stat.mode&0o077)!==0||
   (typeof process.getuid==='function'&&stat.uid!==process.getuid()))throw Error('MANUAL_QA_PATH_INVALID');
 }catch(error){if(error.code!=='ENOENT')throw error;}
 const lockFd=fs.openSync(lock,fs.constants.O_RDWR|fs.constants.O_CREAT|(fs.constants.O_NOFOLLOW||0),0o600);
 try{
  const stat=fs.fstatSync(lockFd);
  if(!stat.isFile()||stat.nlink!==1||(stat.mode&0o077)!==0||
   (typeof process.getuid==='function'&&stat.uid!==process.getuid()))throw Error('MANUAL_QA_PATH_INVALID');
 }finally{fs.closeSync(lockFd);}
 let db,transaction=false,temp;
 try{
  db=new DatabaseSync(lock);
  db.exec('PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS coordination(id INTEGER PRIMARY KEY); BEGIN IMMEDIATE;');
  transaction=true;
  // A killed writer may have left a private temporary file before its rename.
  for(const name of fs.readdirSync(dir)){
   if(!/^\.manual-qa-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.tmp$/.test(name))continue;
   const candidate=path.join(dir,name),stat=fs.lstatSync(candidate);
   if(stat.isFile()&&!stat.isSymbolicLink()&&stat.nlink===1)fs.unlinkSync(candidate);
  }
  const history=readHistory(file);history.push(entry);
  assertClientArtifactValues(history);
  const bytes=JSON.stringify(history,null,2)+'\n';
  if(Buffer.byteLength(bytes)>16000000)throw Error('MANUAL_QA_HISTORY_INVALID');
  temp=path.join(dir,'.manual-qa-'+randomUUID()+'.tmp');
  const out=fs.openSync(temp,'wx',0o600);
  try{fs.writeFileSync(out,bytes,'utf8');fs.fsyncSync(out);}finally{fs.closeSync(out);}
  fs.renameSync(temp,file);temp=undefined;
  db.exec('COMMIT');transaction=false;
  return entry;
 }catch(error){
  if(/database (?:is )?(?:locked|busy)/i.test(String(error.message)))throw Error('MANUAL_QA_BUSY');
  throw error;
 }finally{
  if(temp)fs.rmSync(temp,{force:true});
  if(transaction)try{db.exec('ROLLBACK');}catch{}
  db?.close();
 }
}
