'use strict';
// A local intake session owns one private link and one private database.
const fs=require('node:fs');
const path=require('node:path');
const {randomBytes}=require('node:crypto');
const {assertPrivatePath}=require('../lib/qbe-private-path.cjs');
const {openStore}=require('../lib/qbe-store.cjs');
const {createIntakeServer}=require('../lib/qbe-intake-server.cjs');
const [database,configFile,linkFile]=process.argv.slice(2);
if(!database||!configFile||!linkFile)throw Error('Usage: qbe-intake-serve.cjs ABS_DATABASE ABS_PRIVATE_SCOPE_JSON ABS_NEW_LINK_FILE');
if(process.platform==='win32'||typeof process.getuid!=='function')throw Error('INTAKE_PRIVATE_DIRECTORY_REQUIRED');
process.umask(0o077);
function privateDirectory(dir){
 const stat=fs.lstatSync(assertPrivatePath(dir));
 if(!stat.isDirectory()||(stat.mode&0o077)!==0||stat.uid!==process.getuid())
  throw Error('INTAKE_PRIVATE_DIRECTORY_REQUIRED');
}
function privateFile(file){
 const stat=fs.lstatSync(file);
 if(!stat.isFile()||stat.nlink!==1||(stat.mode&0o077)!==0||stat.uid!==process.getuid())
  throw Error('INTAKE_PRIVATE_FILE_REQUIRED');
 return stat;
}
function sameFile(a,b){return a.dev===b.dev&&a.ino===b.ino;}
function readConfig(file){
 const before=privateFile(file);
 if(before.size>1000000)throw Error('INTAKE_PRIVATE_FILE_REQUIRED');
 const fd=fs.openSync(file,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW);
 try{
  const after=fs.fstatSync(fd);
  if(!sameFile(before,after)||after.size>1000000)throw Error('INTAKE_PRIVATE_FILE_REQUIRED');
  const bytes=fs.readFileSync(fd);
  if(bytes.length>1000000)throw Error('INTAKE_PRIVATE_FILE_REQUIRED');
  return JSON.parse(bytes.toString('utf8'));
 }finally{fs.closeSync(fd);}
}
const dbPath=assertPrivatePath(database),configPath=assertPrivatePath(configFile),link=assertPrivatePath(linkFile);
if(new Set([dbPath,configPath,link]).size!==3)throw Error('INTAKE_PATH_COLLISION');
for(const file of [dbPath,configPath,link])privateDirectory(path.dirname(file));
const config=readConfig(configPath);
const scope=config?.scope;
if(!scope||Object.keys(scope).sort().join(',')!=='orderId,runId,tenantId'||
 !['tenantId','orderId','runId'].every(k=>typeof scope[k]==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(scope[k])))
 throw Error('INTAKE_SESSION_INVALID');
let dbExists=false;
try{privateFile(dbPath);dbExists=true;}catch(e){if(e.code!=='ENOENT')throw e;}
const token=randomBytes(32).toString('hex'),expiresAt=Date.now()+3600000;
let linkFd=fs.openSync(link,'wx',0o600),owned=fs.fstatSync(linkFd),payload='',store,server,closing=false;
function closeLink(){if(linkFd!==null){fs.closeSync(linkFd);linkFd=null;}}
function removeOwnedLink(){
 try{
  const current=privateFile(link);
  if(!sameFile(owned,current))return;
  const fd=fs.openSync(link,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW);
  try{
   if(!sameFile(owned,fs.fstatSync(fd)))return;
   if(fs.readFileSync(fd,'utf8')!==payload)return;
  }finally{fs.closeSync(fd);}
  if(sameFile(owned,fs.lstatSync(link)))fs.unlinkSync(link);
 }catch(e){if(e.code!=='ENOENT')console.error('Intake link cleanup skipped.');}
}
function cleanup(){
 try{closeLink();}finally{removeOwnedLink();if(store){store.close();store=null;}}
}
try{
 if(!dbExists){const fd=fs.openSync(dbPath,'wx',0o600);fs.closeSync(fd);}
 store=openStore(dbPath);
 server=createIntakeServer({store,scope,token,expiresAt});
}catch(e){cleanup();throw e;}
function stop(){
 if(closing)return;
 closing=true;
 server.close(()=>cleanup());
}
server.on('error',e=>{console.error(e.message);process.exitCode=1;stop();});
server.listen(0,'127.0.0.1',()=>{
 try{
  if(!sameFile(owned,privateFile(link)))throw Error('INTAKE_LINK_CHANGED');
  const value='http://127.0.0.1:'+server.address().port+'/#token='+token+'\n';
  fs.writeFileSync(linkFd,value);fs.fsyncSync(linkFd);payload=value;closeLink();
  console.log('Local intake session ready. Private link written to '+link+' (expires in 1 hour).');
 }catch(e){console.error(e.message);process.exitCode=1;stop();}
});
process.once('SIGINT',stop);process.once('SIGTERM',stop);
