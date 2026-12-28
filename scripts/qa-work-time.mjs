#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import storeModule from '../lib/qbe-store.cjs';
import privatePath from '../lib/qbe-private-path.cjs';

// Only operator sessions are controlled here. Machine sessions wrap the runner.
function privateDatabase(arg){
 const file=privatePath.assertPrivatePath(arg),parent=fs.lstatSync(path.dirname(file)),before=fs.lstatSync(file);
 const owned=s=>typeof process.getuid!=='function'||s.uid===process.getuid();
 if(!parent.isDirectory()||(parent.mode&0o077)!==0||!owned(parent)||!before.isFile()||
  before.nlink!==1||(before.mode&0o077)!==0||!owned(before))throw Error('WORK_TIME_PRIVATE_DB_REQUIRED');
 return {file,before};
}
let store;
try{
 const [db,tenantId,orderId,runId,action,...args]=process.argv.slice(2);
 if(!db||!tenantId||!orderId||!runId||!action)throw Error('WORK_TIME_USAGE');
 const {file,before}=privateDatabase(db),scope={tenantId,orderId,runId};
 store=storeModule.openStore(file);
 const after=fs.lstatSync(file);
 if(after.dev!==before.dev||after.ino!==before.ino||after.nlink!==1)throw Error('WORK_TIME_DATABASE_CHANGED');
 let result;
 if(action==='report'&&args.length===0)result=store.workTimeReport(scope);
 else if(action==='start'&&args.length===3){
  const [sessionId,stage,actor]=args;
  result=store.startWorkTime(scope,{sessionId,stage,actor,kind:'operator'});
 }else if(['pause','resume','finish','abandon'].includes(action)&&
  (action==='finish'?args.length===4:args.length===3)){
  const [sessionId,rev,actor,outcome]=args;
  if(!/^[1-9][0-9]*$/.test(rev))throw Error('WORK_TIME_USAGE');
  result=store.transitionWorkTime(scope,{sessionId,revision:Number(rev),actor,action,expectedKind:'operator',...(outcome?{outcome}:{})});
 }else if(action==='abandon-machine'&&args.length===2){
  const [sessionId,rev]=args;
  if(!/^[1-9][0-9]*$/.test(rev))throw Error('WORK_TIME_USAGE');
  result=store.transitionWorkTime(scope,{sessionId,revision:Number(rev),actor:'fixture-runner',
   action:'abandon',expectedKind:'machine'});
 }else throw Error('WORK_TIME_USAGE');
 console.log(JSON.stringify(result,null,2));
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message||'')?error.message:'WORK_TIME_FAILED');
 process.exitCode=2;
}finally{store?.close();}
