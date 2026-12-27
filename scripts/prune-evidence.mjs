import path from 'node:path';
import fs from 'node:fs';
import {parseArgs} from 'node:util';
import {createRequire} from 'node:module';
import {writePrivateExport} from '../lib/legacy-private-output.mjs';

const {planPrune,pruneDir}=createRequire(import.meta.url)('../lib/evidence.cjs');
try{
 const {values,positionals}=parseArgs({allowPositionals:true,options:{
  days:{type:'string'},'dry-run':{type:'boolean'},execute:{type:'boolean'},
  'plan-sha256':{type:'string'},log:{type:'string'},list:{type:'boolean'}
 }});
 const root=process.env.QA_PRIVATE_EVIDENCE_ROOT;
 if(positionals.length!==1||!values.days||!root||
  (values.execute&&values['dry-run'])||(!values.execute&&(values['plan-sha256']||values.log)))
  throw Error('PRUNE_USAGE_REQUIRED');
 const directory=path.resolve(positionals[0]),days=Number(values.days);
 const plan=planPrune(directory,{root,days});
 if(!values.execute){
  console.log(JSON.stringify({status:'PREVIEW',planSha256:plan.sha256,count:plan.files.length,
   bytes:plan.files.reduce((n,f)=>n+f.bytes,0),...(values.list?{files:plan.files}:{})}));
 }else{
  if(values['plan-sha256']!==plan.sha256)throw Error('PRUNE_PLAN_MISMATCH');
  const log=values.log?path.resolve(values.log):path.join(root,'prune-'+plan.sha256+'.json');
  if(path.dirname(log)!==root||!log.endsWith('.json')||
    log.startsWith(directory+path.sep))throw Error('PRUNE_LOG_PRIVATE_ROOT_REQUIRED');
  const intent=log+'.intent.json';
  for(const file of [log,intent]){
   try{fs.lstatSync(file);throw Error('PRUNE_LOG_EXISTS');}
   catch(error){if(error.code!=='ENOENT')throw error;}
  }
  const save=(file,value)=>writePrivateExport(file,Buffer.from(JSON.stringify(value,null,2)+'\n'),{root});
  const base={version:1,planSha256:plan.sha256,days,files:plan.files};
  // Keep the intent even if the process is interrupted during deletion.
  save(intent,{...base,status:'PLANNED'});
  let removed;
  try{
   removed=pruneDir(directory,{root,days,dryRun:false,expectedPlanSha256:plan.sha256});
  }catch(error){
   save(log,{...base,status:'INCOMPLETE',removed:error.removed||[]});
   throw error;
  }
  save(log,{...base,status:'COMPLETED',removed});
  console.log(JSON.stringify({status:'COMPLETED',planSha256:plan.sha256,count:removed.length}));
 }
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message)?error.message:'PRUNE_FAILED');
 process.exitCode=2;
}
