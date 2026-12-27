import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import privatePath from './qbe-private-path.cjs';

const prefix='.qa-export-v1-';
const bundlePrefix='.qa-bundle-v1-';
const bundleName=/^\.qa-bundle-v1-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const transactionName=/^\.qa-export-v1-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const destinationName=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/;
const active=new Set();
const owned=st=>typeof process.getuid!=='function'||st.uid===process.getuid();
const privateMode=st=>(st.mode&0o077)===0&&owned(st);
const same=(a,b)=>a.dev===b.dev&&a.ino===b.ino;
function directory(dir){
 const root=privatePath.assertPrivatePath(dir),st=fs.lstatSync(root);
 if(!st.isDirectory()||!privateMode(st)||fs.realpathSync(root)!==root)
  throw Error('PRIVATE_EXPORT_DIRECTORY_INVALID');
 return root;
}
function syncDirectory(dir){
 const fd=fs.openSync(dir,fs.constants.O_RDONLY|fs.constants.O_DIRECTORY|(fs.constants.O_NOFOLLOW||0));
 try{fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
}
// The directory descriptor is shared with flock and remains open in the parent.
// The kernel releases this lock when a writer is killed.
function withLock(root,work){
 root=directory(root);
 if(process.platform!=='linux')throw Error('PRIVATE_EXPORT_LOCK_UNAVAILABLE');
 if(active.has(root))throw Error('PRIVATE_EXPORT_BUSY');
 active.add(root);
 let fd;
 try{
  fd=fs.openSync(root,fs.constants.O_RDONLY|fs.constants.O_DIRECTORY|(fs.constants.O_NOFOLLOW||0));
  const opened=fs.fstatSync(fd),named=fs.lstatSync(root);
  if(!opened.isDirectory()||!privateMode(opened)||!same(opened,named))throw Error('PRIVATE_EXPORT_DIRECTORY_INVALID');
  const lock=spawnSync('flock',['--exclusive','--nonblock','3'],{stdio:['ignore','pipe','pipe',fd],timeout:5000});
  if(lock.error||lock.signal||lock.status===null||lock.status>1)throw Error('PRIVATE_EXPORT_LOCK_UNAVAILABLE');
  if(lock.status===1)throw Error('PRIVATE_EXPORT_BUSY');
  return work(root);
 }finally{if(fd!==undefined)fs.closeSync(fd);active.delete(root);}
}
function regular(file){
 const st=fs.lstatSync(file);
 if(!st.isFile()||!privateMode(st)||st.nlink<1||st.nlink>2)throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 return st;
}
// Only the reserved transaction directory is cleaned. Published destinations
// are never removed, including when a process dies immediately after linking.
function cleanTransaction(root,dir){
 const st=fs.lstatSync(dir);
 if(!st.isDirectory()||!privateMode(st)||fs.realpathSync(dir)!==dir)
  throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 const names=fs.readdirSync(dir).sort();
 if(names.some(n=>!['intent.json','payload'].includes(n)))throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 const intent=path.join(dir,'intent.json'),payload=path.join(dir,'payload');
 const hasIntent=names.includes('intent.json'),hasPayload=names.includes('payload');
 if(hasIntent&&regular(intent).nlink!==1)throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 if(hasPayload){
  if(!hasIntent)throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
  let meta;
  try{
   if(fs.statSync(intent).size>1024)throw Error();
   meta=JSON.parse(fs.readFileSync(intent,'utf8'));
  }catch{throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');}
  if(!meta||Object.keys(meta).sort().join(',')!=='destination,id,version'||meta.version!==1||
   meta.id!==path.basename(dir).slice(prefix.length)||!destinationName.test(meta.destination||''))
   throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
  const data=regular(payload);
  if(data.nlink===2){
   let target;
   try{target=fs.lstatSync(path.join(root,meta.destination));}catch{throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');}
   if(!target.isFile()||!same(data,target))throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
  }
  fs.unlinkSync(payload);
 }
 if(hasIntent)fs.unlinkSync(intent);
 fs.rmdirSync(dir);
 syncDirectory(root);
}
function recoverLocked(root){
 let recovered=0;
 for(const name of fs.readdirSync(root).sort()){
  if(transactionName.test(name))cleanTransaction(root,path.join(root,name));
  else if(bundleName.test(name))cleanBundle(root,path.join(root,name));
  else continue;
  recovered++;
 }
 return recovered;
}
export function recoverPrivateExports(root){
 return withLock(root,recoverLocked);
}
// onPhase is an in-process observation hook for crash tests. No environment
// variable can enable it in the command-line exporters.
export function publishPrivateBytes(root,name,bytes,{onPhase}={}){
 if(typeof name!=='string'||!destinationName.test(name)||!Buffer.isBuffer(bytes)||bytes.length>16000000)
  throw Error('PRIVATE_EXPORT_INVALID');
 return withLock(root,root=>{
  recoverLocked(root);
  const id=randomUUID(),dir=path.join(root,prefix+id),target=path.join(root,name);
  const phase=value=>{if(onPhase)onPhase(value);};
  fs.mkdirSync(dir,{mode:0o700});
  try{
   syncDirectory(root);phase('directory-created');
   const intent=path.join(dir,'intent.json'),payload=path.join(dir,'payload');
   let fd=fs.openSync(intent,'wx',0o600);
   try{
    fs.writeFileSync(fd,JSON.stringify({version:1,id,destination:name}));
    fs.fsyncSync(fd);
   }finally{fs.closeSync(fd);}
   syncDirectory(dir);phase('intent-synced');
   fd=fs.openSync(payload,'wx',0o600);
   try{
    phase('payload-created');
    fs.writeFileSync(fd,bytes);phase('payload-written');fs.fsyncSync(fd);
   }finally{fs.closeSync(fd);}
   syncDirectory(dir);phase('payload-synced');
   fs.linkSync(payload,target);
   syncDirectory(root);phase('linked');
   return target;
  }finally{cleanTransaction(root,dir);}
 });
}

// A bundle uses an immutable intent and a commit marker. Until the marker is
// durable, recovery removes only links to the staged inodes. Readers must still
// verify the complete bundle because multiple names cannot appear atomically.
function cleanBundle(root,dir){
 const st=fs.lstatSync(dir);
 if(!st.isDirectory()||!privateMode(st)||fs.realpathSync(dir)!==dir)
  throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 const names=fs.readdirSync(dir).sort(),intent=path.join(dir,'intent.json'),
  draft=path.join(dir,'intent.tmp'),marker=path.join(dir,'committed');
 if(names.includes('intent.tmp')){
  if(names.length!==1||regular(draft).nlink!==1)throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
  fs.unlinkSync(draft);fs.rmdirSync(dir);syncDirectory(root);return;
 }
 if(!names.includes('intent.json')){
  if(names.length)throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
  fs.rmdirSync(dir);syncDirectory(root);return;
 }
 if(regular(intent).nlink!==1)throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 let meta;
 try{
  if(fs.statSync(intent).size>16384)throw Error();
  meta=JSON.parse(fs.readFileSync(intent,'utf8'));
 }catch{throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');}
 if(!meta||Object.keys(meta).sort().join(',')!=='destinations,id,version'||meta.version!==1||
  meta.id!==path.basename(dir).slice(bundlePrefix.length)||!Array.isArray(meta.destinations)||
  !meta.destinations.length||meta.destinations.length>16||
  meta.destinations.some(n=>typeof n!=='string'||!destinationName.test(n))||
  new Set(meta.destinations).size!==meta.destinations.length)
  throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 const allowed=new Set(['intent.json','committed',...meta.destinations.map((_,i)=>'part-'+i)]);
 if(names.some(n=>!allowed.has(n)))throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 const committed=names.includes('committed');
 if(committed&&(regular(marker).nlink!==1||fs.statSync(marker).size!==0))
  throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
 // Check every link before removing anything.
 const parts=[];
 for(let i=0;i<meta.destinations.length;i++){
  const part=path.join(dir,'part-'+i),target=path.join(root,meta.destinations[i]);
  if(!names.includes('part-'+i)){
   // Missing parts are possible during interrupted staging or cleanup.
   if(committed)try{const targetStat=regular(target);if(targetStat.nlink!==1)throw Error();}
   catch{throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');}
   continue;
  }
  const stat=regular(part);
  let named;
  try{named=fs.lstatSync(target);}catch(error){if(error.code!=='ENOENT')throw error;}
  if(stat.nlink===2&&(!named||!named.isFile()||!same(stat,named)))
   throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
  if(committed&&(!named||!named.isFile()||!same(stat,named)))
   throw Error('PRIVATE_EXPORT_RECOVERY_UNSAFE');
  parts.push({part,target,linked:stat.nlink===2});
 }
 for(const {part,target,linked} of parts){
  if(linked&&!committed){fs.unlinkSync(target);syncDirectory(root);}
  fs.unlinkSync(part);
 }
 syncDirectory(dir);
 if(committed){fs.unlinkSync(marker);syncDirectory(dir);}
 fs.unlinkSync(intent);syncDirectory(dir);fs.rmdirSync(dir);syncDirectory(root);
}
export function publishPrivateBundle(root,entries,{onPhase}={}){
 if(!Array.isArray(entries)||!entries.length||entries.length>16||
  entries.some(e=>!Array.isArray(e)||e.length!==2||typeof e[0]!=='string'||!destinationName.test(e[0])||
   !Buffer.isBuffer(e[1])||e[1].length>16000000)||new Set(entries.map(e=>e[0])).size!==entries.length)
  throw Error('PRIVATE_EXPORT_INVALID');
 return withLock(root,root=>{
  recoverLocked(root);
  for(const [name] of entries){
   try{fs.lstatSync(path.join(root,name));throw Error('PRIVATE_EXPORT_EXISTS');}
   catch(error){if(error.code!=='ENOENT')throw error;}
  }
  const id=randomUUID(),dir=path.join(root,bundlePrefix+id),phase=value=>{if(onPhase)onPhase(value);};
  fs.mkdirSync(dir,{mode:0o700});
  try{
   syncDirectory(root);phase('bundle-directory-created');
   const tmp=path.join(dir,'intent.tmp'),intent=path.join(dir,'intent.json');
   let fd=fs.openSync(tmp,'wx',0o600);
   try{fs.writeFileSync(fd,JSON.stringify({version:1,id,destinations:entries.map(e=>e[0])}));fs.fsyncSync(fd);}
   finally{fs.closeSync(fd);}
   fs.renameSync(tmp,intent);syncDirectory(dir);phase('bundle-intent-synced');
   for(let i=0;i<entries.length;i++){
    fd=fs.openSync(path.join(dir,'part-'+i),'wx',0o600);
    try{fs.writeFileSync(fd,entries[i][1]);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
    syncDirectory(dir);phase('bundle-part-synced:'+i);
   }
   for(let i=0;i<entries.length;i++){
    fs.linkSync(path.join(dir,'part-'+i),path.join(root,entries[i][0]));
    syncDirectory(root);phase('bundle-linked:'+i);
   }
   fd=fs.openSync(path.join(dir,'committed'),'wx',0o600);
   try{fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
   syncDirectory(dir);phase('bundle-committed');
   return entries.map(([name])=>path.join(root,name));
  }finally{cleanBundle(root,dir);}
 });
}
