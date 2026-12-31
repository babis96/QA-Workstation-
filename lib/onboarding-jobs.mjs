import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {privateRoot,sha,intakeFile,exportFiles} from './customer-onboarding.mjs';
import {publishPrivateBytes,publishPrivateBundle,recoverPrivateExports} from './private-export-transaction.mjs';
import {preflight} from '../scripts/preflight.mjs';

const bytes=v=>Buffer.from(JSON.stringify(v,null,2)+'\n');
const sameFile=(file,b)=>{
 const st=fs.lstatSync(file);
 if(!st.isFile()||st.nlink!==1||(st.mode&0o077)!==0||!fs.readFileSync(file).equals(b))throw Error('EXPORT_CONFLICT');
};
export function publishOnboarding(a,root){
 root=privateRoot(root);
 if(a.state==='intake_export_pending'){
  const name=a.id+'-r'+a.revision+'-intake.json',b=bytes(intakeFile(a));
  recoverPrivateExports(root);
  try{sameFile(path.join(root,name),b);}catch(e){
   if(e.code!=='ENOENT')throw e;
   publishPrivateBytes(root,name,b);sameFile(path.join(root,name),b);
  }
  return;
 }
 if(a.state!=='export_pending')throw Error('EXPORT_STATE_INVALID');
 const dir=privateRoot(path.join(root,a.id+'-r'+a.revision+'-config'));
 const files=exportFiles(a);
 files['CONSENT.md']=null;
 const entries=Object.entries(files).map(([name,value])=>[name,value===null?
  Buffer.from('# QA Workstation onboarding consent\n\nApplication: '+a.id+'\nRevision: '+a.revision+
   '\nScope digest: '+a.digest+'\nConsent recorded at: '+new Date(a.consent.at).toISOString()+
   '\nThe private receipt records the authenticated customer attestation and domain evidence.\nIndependent certification and execution authorization remain separate.\n'):bytes(value)]);
 return (async()=>{
  const stage=fs.mkdtempSync(path.join(root,a.id+'-r'+a.revision+'-stage-'));
  try{
   for(const [name,b] of entries)fs.writeFileSync(path.join(stage,name),b,{flag:'wx',mode:0o600});
   const result=await preflight(stage);
   if(result.errors.length||result.warnings.length)throw Error('EXPORT_PREFLIGHT_FAILED');
  }finally{fs.rmSync(stage,{recursive:true,force:true});}
  recoverPrivateExports(dir);
  const existing=entries.filter(([name])=>fs.existsSync(path.join(dir,name)));
  if(existing.length){
   if(existing.length!==entries.length)throw Error('EXPORT_CONFLICT');
   for(const [name,b] of entries)sameFile(path.join(dir,name),b);
  }else publishPrivateBundle(dir,entries);
  for(const [name,b] of entries)sameFile(path.join(dir,name),b);
 })();
}
// Remove only files created by this application. Unknown entries halt the purge.
export function purgeOnboardingFiles(id,root){
 if(!/^qa-[a-f0-9]{16}$/.test(id))throw Error('PURGE_ID_INVALID');
 root=privateRoot(root);recoverPrivateExports(root);
 const names=fs.readdirSync(root).filter(n=>n.startsWith(id+'-'));
 const files=[],dirs=[];
 const checkFile=file=>{
  const st=fs.lstatSync(file);
  if(!st.isFile()||st.nlink!==1||(st.mode&0o077)!==0||
   (typeof process.getuid==='function'&&st.uid!==process.getuid()))throw Error('PURGE_FILE_INVALID');
  files.push(file);
 };
 for(const name of names){
  const file=path.join(root,name);
  const suffix=name.slice(id.length);
  if(/^-r[1-9][0-9]*-intake\.json$/.test(suffix)){checkFile(file);continue;}
  if(!/^-r[1-9][0-9]*-(config|stage-[a-zA-Z0-9]{6})$/.test(suffix))throw Error('PURGE_FILE_INVALID');
  privateRoot(file);recoverPrivateExports(file);
  const allowed=['sites.json','pilot.json','onboarding-receipt.json','CONSENT.md'];
  for(const entry of fs.readdirSync(file)){
   if(!allowed.includes(entry))throw Error('PURGE_FILE_INVALID');
   checkFile(path.join(file,entry));
  }
  dirs.push(file);
 }
 for(const file of files)fs.unlinkSync(file);
 for(const dir of dirs)fs.rmdirSync(dir);
}
export async function sendMail(config,m){
 const message='From: '+config.mailFrom+'\r\nTo: '+m.recipient+
  '\r\nSubject: QA Workstation onboarding\r\nContent-Type: text/plain; charset=UTF-8\r\n'+
  'Auto-Submitted: auto-generated\r\n\r\n'+m.body.replace(/\r?\n/g,'\r\n');
 if(config.transport==='spool'){
  if(!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(config.origin))throw Error('SPOOL_LOCAL_ONLY');
  const dir=privateRoot(path.join(config.dataDir,'mail-spool'));
  fs.writeFileSync(path.join(dir,randomBytes(16).toString('hex')+'.eml'),message,{flag:'wx',mode:0o600});
  return;
 }
 await new Promise((resolve,reject)=>{
  const child=spawn(config.transport,['-i','-t'],{stdio:['pipe','ignore','ignore'],shell:false});
  const timer=setTimeout(()=>{child.kill('SIGKILL');},15000);
  child.on('error',()=>{clearTimeout(timer);reject(Error('MAIL_TRANSPORT_FAILED'));});
  child.on('close',code=>{clearTimeout(timer);code===0?resolve():reject(Error('MAIL_TRANSPORT_FAILED'));});
  child.stdin.on('error',()=>{});child.stdin.end(message);
 });
}
export function startJobs({store,signer,config,resolver,transport=sendMail}){
 let busy=false,stopped=false,lastDns=0,lastClean=0,lastPurge=0;
 const operator={role:'operator',subject:'system'};
 async function tick(){
  if(busy||stopped)return;busy=true;
  try{
   store.expireDue();
   for(let i=0;i<20;i++){
    const m=store.claimMail();if(!m)break;
    if(!store.validMail(m)){store.finishMail(m.id,true,m.attempts);continue;}
    try{await transport(config,m);store.finishMail(m.id,true,m.attempts);}
    catch{store.finishMail(m.id,false,m.attempts);}
   }
   if(Date.now()-lastDns>=60000){
    lastDns=Date.now();
    const ids=store.pendingStates('awaiting_dns');
    for(let i=0;i<ids.length;i+=5)await Promise.all(ids.slice(i,i+5).map(async id=>{
     store.dnsAttempt(id);
     try{await store.verifyDns(id,operator,signer,resolver);}catch{}
    }));
   }
   for(const state of ['intake_export_pending','export_pending']){
    for(const id of store.pendingStates(state)){
     try{const a=store.load(id,operator);if(a.state!==state)continue;
      await publishOnboarding(a,path.join(config.dataDir,'exports'));store.markExport(id,a.version);store.clearJobError(id,state);
     }catch(e){store.jobError(id,state,e.message||'JOB_FAILED');} // Remains pending and visible to operators for retry.
    }
   }
   if(Date.now()-lastClean>600000){store.cleanup();lastClean=Date.now();}
   if(Date.now()-lastPurge>3600000){
    lastPurge=Date.now();
    for(const id of store.archivedDue()){
     try{const a=store.load(id,operator);purgeOnboardingFiles(id,path.join(config.dataDir,'exports'));store.purge(id,a.version);}
     catch(e){store.jobError(id,'purge',e.message||'PURGE_FAILED');}
    }
   }
  }finally{busy=false;}
 }
 const timer=setInterval(()=>tick().catch(()=>{}),2000);timer.unref();
 return {tick,stop(){stopped=true;clearInterval(timer);}};
}

