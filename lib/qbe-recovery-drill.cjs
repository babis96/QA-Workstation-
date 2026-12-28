'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawn,spawnSync}=require('node:child_process');
const {openStore}=require('./qbe-store.cjs');
const {backupInstance,restoreInstance}=require('./qbe-sqlite-recovery.cjs');

const resolver=path.resolve(__dirname,'../scripts/qa-node.sh');
const childProgram=`
 const {DatabaseSync}=require('node:sqlite');
 const db=new DatabaseSync(process.argv[1]);
 db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; BEGIN IMMEDIATE');
 const result=db.prepare("UPDATE records SET payload=? WHERE tenant=? AND ord=? AND run=?")
  .run(JSON.stringify({value:'uncommitted'}),'tenant_a','order_a','run_a');
 if(result.changes!==1)throw Error('DRILL_ROW_NOT_FOUND');
 process.send({ready:true});
 setInterval(()=>{},1000);
`;
function isWslKernel(release){return typeof release==='string'&&/microsoft|wsl/i.test(release);}
function cleanShell(home,args){
 const r=spawnSync('/usr/bin/bash',['--noprofile','--norc',resolver,...args],{
  env:{HOME:home,PATH:'/usr/bin:/bin',LANG:'C.UTF-8'},encoding:'utf8',timeout:15000});
 if(r.error||r.status!==0)throw Error('DRILL_CLEAN_SHELL_FAILED: '+(r.stderr||r.error?.message||r.status));
 return r.stdout.trim();
}
function verifyShell(home){
 const selected=cleanShell(home,['--resolve']);
 assert.equal(fs.realpathSync(selected),fs.realpathSync(process.execPath),'resolved Node differs from running Node');
 assert.equal(cleanShell(home,['-p','process.versions.node']),process.versions.node);
 return selected;
}
function startInterruptedWriter(source){
 const child=spawn(process.execPath,['-e',childProgram,source],{stdio:['ignore','pipe','pipe','ipc']});
 let stderr='';
 child.stderr.on('data',b=>{stderr=(stderr+b.toString()).slice(-4000);});
 child.stdout.resume();
 const closed=new Promise(resolve=>{
  child.once('close',(code,signal)=>resolve({code,signal}));
  child.once('error',()=>{});
 });
 const ready=new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{child.kill('SIGKILL');reject(Error('DRILL_WRITER_TIMEOUT'));},15000);
  child.once('message',message=>{
   clearTimeout(timer);
   if(message?.ready===true)resolve();else reject(Error('DRILL_WRITER_BAD_MESSAGE'));
  });
  child.once('error',e=>{clearTimeout(timer);reject(e);});
  child.once('close',(code,signal)=>{
   clearTimeout(timer);reject(Error('DRILL_WRITER_EXITED '+code+' '+signal+' '+stderr));
  });
 });
 return {child,ready,closed};
}
async function runRecoveryDrill({mode}={}){
 if(!['local','wsl'].includes(mode))throw Error('DRILL_MODE_REQUIRED');
 if(process.platform!=='linux'||process.versions.node.split('.')[0]!=='24')throw Error('DRILL_LINUX_NODE24_REQUIRED');
 const wslKernelDetected=isWslKernel(os.release());
 if(mode==='wsl'&&!wslKernelDetected)throw Error('DRILL_WSL_KERNEL_REQUIRED');
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-recovery-drill-'));
 let writer;
 try{
  let home=process.env.HOME;
  if(mode==='local'){
   home=path.join(root,'home');
   const bin=path.join(home,'.local','opt','node-24','bin');
   fs.mkdirSync(bin,{recursive:true,mode:0o700});
   fs.symlinkSync(process.execPath,path.join(bin,'node'));
  }
  if(!home||!path.isAbsolute(home))throw Error('DRILL_HOME_REQUIRED');
  const first=verifyShell(home),second=verifyShell(home);
  assert.equal(first,second,'clean shell resolution changed');
  const source=path.join(root,'source.sqlite'),snapshot=path.join(root,'snapshot.sqlite'),
   restored=path.join(root,'restored.sqlite');
  const a={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
  const b={tenantId:'tenant_b',orderId:'order_b',runId:'run_b'};
  let store=openStore(source);
  try{store.put(a,{value:'committed_a'});store.put(b,{value:'committed_b'});}
  finally{store.close();}
  writer=startInterruptedWriter(source);
  await writer.ready;
  // SQLite's online backup must see committed data while the writer holds an uncommitted transaction.
  const backup=await backupInstance({source,destination:snapshot,expectedTenantIds:['tenant_a','tenant_b']});
  assert.equal(writer.child.kill('SIGKILL'),true);
  const exit=await writer.closed;
  assert.equal(exit.signal,'SIGKILL','writer was not killed');
  assert.equal(verifyShell(home),first,'Node changed after interruption');
  store=openStore(source);
  try{assert.deepEqual(store.get(a),{value:'committed_a'});assert.deepEqual(store.get(b),{value:'committed_b'});}
  finally{store.close();}
  const options={source:snapshot,destination:restored,expectedTenantIds:['tenant_a','tenant_b']};
  assert.throws(()=>restoreInstance({...options,expectedSha256:'0'.repeat(64)}),/HASH_MISMATCH/);
  assert.equal(fs.existsSync(restored),false);
  assert.throws(()=>restoreInstance({...options,expectedSha256:backup.sha256,expectedTenantIds:['tenant_a']}),/TENANT_SET_MISMATCH/);
  const receipt=restoreInstance({...options,expectedSha256:backup.sha256});
  assert.throws(()=>restoreInstance({...options,expectedSha256:backup.sha256}),/DESTINATION/);
  store=openStore(restored);
  try{
   assert.deepEqual(store.get(a),{value:'committed_a'});
   assert.deepEqual(store.get(b),{value:'committed_b'});
   assert.equal(store.get({...a,tenantId:'tenant_b'}),null);
  }finally{store.close();}
  return {
   drillVersion:1,scope:mode==='wsl'?'synthetic-data-on-wsl':'synthetic-linux',
   platform:process.platform,wslKernelDetected,nodeVersion:process.versions.node,
   checks:{cleanShellRepeated:true,onlineBackupDuringWrite:true,writerKilled:true,
    restartRolledBackUncommitted:true,trustedHashRequired:true,tenantSetRequired:true,
    restoreWithoutOverwrite:true,restoredTenantIsolation:true},
   backupSha256:backup.sha256,restoredSha256:receipt.sha256,
   backupSchema:backup.version,restoredSchema:receipt.version
  };
 }finally{
  if(writer){
   if(writer.child.exitCode===null&&writer.child.signalCode===null)writer.child.kill('SIGKILL');
   await writer.closed;
  }
  fs.rmSync(root,{recursive:true,force:true});
 }
}
module.exports={isWslKernel,runRecoveryDrill};
