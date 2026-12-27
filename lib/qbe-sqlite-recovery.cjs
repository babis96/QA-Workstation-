'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {DatabaseSync,backup}=require('node:sqlite');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const {openStore,SCHEMA_VERSION}=require('./qbe-store.cjs');
const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
function hash(file){
 const h=createHash('sha256'),fd=fs.openSync(file,'r'),buffer=Buffer.allocUnsafe(1024*1024);
 try{let n;while((n=fs.readSync(fd,buffer,0,buffer.length,null))>0)h.update(buffer.subarray(0,n));}
 finally{fs.closeSync(fd);}
 return h.digest('hex');
}
const quote=s=>'"'+s.replaceAll('"','""')+'"';
function inspectSnapshot(file){
 file=assertPrivatePath(file);
 const db=new DatabaseSync(file,{readOnly:true});
 try{
  const integrity=db.prepare('PRAGMA integrity_check').all();
  if(integrity.length!==1||integrity[0].integrity_check!=='ok')throw Error('SQLITE_INTEGRITY_FAILED');
  const version=db.prepare('PRAGMA user_version').get().user_version;
  if(version<1||version>SCHEMA_VERSION)throw Error('SQLITE_SCHEMA_UNSUPPORTED');
  const tenants=new Set(),unscoped=[];
  const tables=db.prepare("SELECT name FROM sqlite_schema WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all();
  for(const {name} of tables){
   const columns=db.prepare('PRAGMA table_info('+quote(name)+')').all().map(r=>r.name);
   const tenant=columns.includes('tenant')?'tenant':columns.includes('tenant_id')?'tenant_id':null;
   if(!tenant){unscoped.push(name);continue;}
   for(const row of db.prepare('SELECT DISTINCT '+quote(tenant)+' AS tenant FROM '+quote(name)).all()){
    if(!validId(row.tenant))throw Error('SQLITE_INVALID_TENANT');
    tenants.add(row.tenant);
   }
  }
  return {version,tenantIds:[...tenants].sort(),unscopedTables:unscoped};
 }finally{db.close();}
}
function requireTenants(actual,expected){
 if(!Array.isArray(expected)||!expected.length||expected.some(x=>!validId(x))||
  new Set(expected).size!==expected.length||JSON.stringify([...expected].sort())!==JSON.stringify(actual))
  throw Error('SQLITE_TENANT_SET_MISMATCH');
}
function destinationPath(destination){
 destination=assertPrivatePath(destination);
 if(fs.existsSync(destination)||!fs.statSync(path.dirname(destination)).isDirectory())throw Error('SQLITE_DESTINATION_EXISTS_OR_INVALID');
 return destination;
}
// This is an instance backup. All tenants must be explicitly acknowledged.
async function backupInstance({source,destination,expectedTenantIds}){
 source=assertPrivatePath(source);destination=destinationPath(destination);
 const temp=fs.mkdtempSync(path.join(path.dirname(destination),'.qbe-backup-'));
 const staged=path.join(temp,'snapshot.sqlite');
 try{
  const db=new DatabaseSync(source,{readOnly:true});
  try{await backup(db,staged);}finally{db.close();}
  fs.chmodSync(staged,0o600);
  const inspection=inspectSnapshot(staged);
  requireTenants(inspection.tenantIds,expectedTenantIds);
  const sha256=hash(staged);
  fs.linkSync(staged,destination);
  return {...inspection,sha256};
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
}
// Restore to a new installation only. Migration happens on the private copy.
function restoreInstance({source,destination,expectedSha256,expectedTenantIds}){
 source=assertPrivatePath(source);destination=destinationPath(destination);
 if(typeof expectedSha256!=='string'||!/^[a-f0-9]{64}$/.test(expectedSha256))throw Error('SQLITE_TRUSTED_HASH_REQUIRED');
 const temp=fs.mkdtempSync(path.join(path.dirname(destination),'.qbe-restore-'));
 const staged=path.join(temp,'restore.sqlite');
 try{
  fs.copyFileSync(source,staged,fs.constants.COPYFILE_EXCL);fs.chmodSync(staged,0o600);
  if(hash(staged)!==expectedSha256)throw Error('SQLITE_HASH_MISMATCH');
  const before=inspectSnapshot(staged);requireTenants(before.tenantIds,expectedTenantIds);
  const store=openStore(staged);store.close();
  const after=inspectSnapshot(staged);requireTenants(after.tenantIds,expectedTenantIds);
  fs.linkSync(staged,destination);
  return {beforeVersion:before.version,...after,sha256:hash(destination)};
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
}
module.exports={inspectSnapshot,backupInstance,restoreInstance};
