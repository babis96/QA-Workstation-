import fs from 'node:fs';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {createHash,randomUUID} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import {readPrivateBytes,readPrivateJson,uuid} from './private-record-store.mjs';
import {requirePrivateOutputDirectory} from './legacy-private-output.mjs';
import {assertClientArtifactValues,assertClientArtifactText} from './client-artifact-privacy.mjs';
import {archiveRun} from '../dashboard/report-evidence.mjs';

const activeLocks=new Set();
const sha=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
function privateDirectory(dir,create=false){
 privatePath.assertPrivatePath(dir);
 if(create)try{fs.mkdirSync(dir,{mode:0o700});}catch(error){if(error.code!=='EEXIST')throw error;}
 return requirePrivateOutputDirectory(dir,{root:dir});
}
function regularPrivate(file){
 privatePath.assertPrivatePath(file);
 let stat;
 try{stat=fs.lstatSync(file);}catch(error){if(error.code==='ENOENT')return null;throw error;}
 if(!stat.isFile()||stat.nlink!==1||(stat.mode&0o077)!==0||
  (typeof process.getuid==='function'&&stat.uid!==process.getuid()))throw Error('CLIENT_REPORT_FILE_INVALID');
 return stat;
}
// The caller holds the per-directory SQLite lock. A crash leaves the state RUNNING.
function replacePrivate(file,bytes){
 const dir=privateDirectory(path.dirname(file));regularPrivate(file);
 const temp=path.join(dir,'.report-'+randomUUID()+'.tmp');
 const fd=fs.openSync(temp,'wx',0o600);
 try{
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  regularPrivate(file);fs.renameSync(temp,file);
  const parent=fs.openSync(dir,fs.constants.O_RDONLY);
  try{fs.fsyncSync(parent);}finally{fs.closeSync(parent);}
 }finally{fs.rmSync(temp,{force:true});}
}
function jsonReplace(file,value){replacePrivate(file,Buffer.from(JSON.stringify(value,null,2)+'\n'));}
function readIfPresent(file){
 return regularPrivate(file)?readPrivateJson(file,16000000):null;
}

// The config directory explicitly selects the private report location.
export async function withPrivateClientReports(configFile,cfg,{scope,priorId}={},work){
 const config=privatePath.assertPrivatePath(path.resolve(configFile));
 const parent=privateDirectory(path.dirname(config));
 if(typeof cfg?.slug!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(cfg.slug)||
  !scope||scope.tenantId!==cfg.slug)throw Error('CLIENT_REPORT_SCOPE_MISMATCH');
 const directory=privateDirectory(path.join(parent,'reports'),true);
 const lock=path.join(directory,'.audit-lock.sqlite');
 if(activeLocks.has(lock))throw Error('CLIENT_REPORT_BUSY');
 activeLocks.add(lock);
 let db,locked=false,active=false,started=false,published=false,runId,base;
 const stateFile=path.join(directory,'audit-state.json');
 try{
  // Never open and close an additional descriptor for an existing SQLite
  // database while a connection may hold POSIX locks on it.
  if(!regularPrivate(lock)){
   try{const fd=fs.openSync(lock,'wx',0o600);fs.closeSync(fd);}
   catch(error){if(error.code!=='EEXIST')throw error;regularPrivate(lock);}
  }
  db=new DatabaseSync(lock);
  db.exec('PRAGMA busy_timeout=1000');
  try{
   db.exec('CREATE TABLE IF NOT EXISTS writer_lock(id INTEGER PRIMARY KEY, value INTEGER NOT NULL);');
   db.exec('INSERT OR IGNORE INTO writer_lock VALUES(1,0);');
   db.exec('BEGIN IMMEDIATE; UPDATE writer_lock SET value=value+1 WHERE id=1;');
   locked=true;active=true;
  }catch{throw Error('CLIENT_REPORT_BUSY');}
  const prior=priorId===undefined?readIfPresent(path.join(directory,'client-summary.json')):(()=>{
   if(!uuid(priorId))throw Error('CLIENT_REPORT_PRIOR_INVALID');
   const runs=privateDirectory(path.join(directory,'runs'));
   const record=readIfPresent(path.join(runs,priorId+'.json'));
   if(!record||record.runId!==priorId||record.slug!==cfg.slug||record.baseUrl!==cfg.baseUrl||record.client!==cfg.name)
    throw Error('CLIENT_REPORT_PRIOR_INVALID');
   return record;
  })();
  if(prior&&(prior.slug!==cfg.slug||prior.baseUrl!==cfg.baseUrl||prior.client!==cfg.name))throw Error('CLIENT_REPORT_PRIOR_INVALID');
  runId=randomUUID();
  base={version:1,runId,scopeDigest:sha([cfg.slug,cfg.baseUrl,scope])};
  jsonReplace(stateFile,{...base,status:'RUNNING'});started=true;
  const publish=(summary,markdown)=>{
   if(!active||!locked||published||summary.runId!==runId||summary.slug!==cfg.slug||summary.baseUrl!==cfg.baseUrl||
    summary.client!==cfg.name)throw Error('CLIENT_REPORT_SCOPE_MISMATCH');
   assertClientArtifactValues(summary);assertClientArtifactText(markdown);
   const previous=['client-summary.json','CLIENT_REPORT.md'].filter(name=>regularPrivate(path.join(directory,name)));
   if(previous.length){
    const recovery=privateDirectory(path.join(directory,'recovery'),true);
    const snapshot=path.join(recovery,runId);
    fs.mkdirSync(snapshot,{mode:0o700});
    for(const name of previous)replacePrivate(path.join(snapshot,name),readPrivateBytes(path.join(directory,name),16000000));
    const parent=fs.openSync(recovery,fs.constants.O_RDONLY);
    try{fs.fsyncSync(parent);}finally{fs.closeSync(parent);}
   }
   privateDirectory(path.join(directory,'runs'),true);
   archiveRun(directory,summary);
   const archive=fs.openSync(path.join(directory,'runs',runId+'.json'),fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
   try{fs.fsyncSync(archive);}finally{fs.closeSync(archive);}
   const archiveDir=fs.openSync(path.join(directory,'runs'),fs.constants.O_RDONLY);
   try{fs.fsyncSync(archiveDir);}finally{fs.closeSync(archiveDir);}
   jsonReplace(path.join(directory,'client-summary.json'),summary);
   replacePrivate(path.join(directory,'CLIENT_REPORT.md'),Buffer.from(markdown));
   jsonReplace(stateFile,{...base,status:'COMPLETE'});published=true;
  };
  return await work({directory,runId,prior,publish});
 }finally{
  active=false;
  try{if(started&&!published)jsonReplace(stateFile,{...base,status:'INCOMPLETE'});}
  finally{try{if(locked)db.exec('ROLLBACK');}finally{try{db?.close();}finally{activeLocks.delete(lock);}}}
 }
}
