#!/usr/bin/env node
import {randomUUID} from 'node:crypto';
import {localEcjaSourceIdentity,recordLocalEcjaRun,readLocalEcjaRun} from '../lib/ecja-local-ledger.mjs';
try{
 const args=process.argv.slice(2),opts={};
 for(let i=0;i<args.length;i++){
  const flag=args[i];if(!['--cases','--engines','--run-id','--verify'].includes(flag)||Object.hasOwn(opts,flag))throw Error('INVALID_ARGUMENTS');
  if(flag==='--verify')opts[flag]=true;
  else{if(!args[i+1]||args[i+1].startsWith('--'))throw Error('INVALID_ARGUMENTS');opts[flag]=args[++i];}
 }
 if(opts['--verify']&&!opts['--run-id'])throw Error('RUN_ID_REQUIRED');
 const file=process.env.QA_ECJA_LEDGER_PATH;
 if(!file)throw Error('PRIVATE_LEDGER_REQUIRED');
 const plan={...(opts['--cases']?{ids:opts['--cases'].split(',')}:{}),
  ...(opts['--engines']?{engines:opts['--engines'].split(',')}: {})};
 const input={tenantId:'local_lab',orderId:'ecja',runId:opts['--run-id']??'run_'+randomUUID(),
  ...localEcjaSourceIdentity(),plan};
 const result=opts['--verify']?readLocalEcjaRun(file,input):await recordLocalEcjaRun(file,input);
 console.log(JSON.stringify({runId:input.runId,counts:result.counts,sha256:result.sha256,
  independentlyCertified:false,releaseAuthorized:false,...(result.replayed!==undefined?{replayed:result.replayed}:{})}));
 process.exitCode=result.counts.blocked||result.counts.failed?2:0;
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message)?error.message:'LEDGER_OPERATION_BLOCKED');process.exitCode=2;
}
