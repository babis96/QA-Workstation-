import {isDeepStrictEqual} from 'node:util';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {fixtureViewports} from './fixture-viewports.mjs';

// Restarting creates a separately approved run. Only read-only journeys can be
// repeated. The previous grant is revoked before the new run starts.
const sameScope=(a,b)=>a&&b&&['tenantId','orderId','runId'].every(k=>a[k]===b[k]);
const id=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v);
function readOnly(config){
 const p=config?.permission;
 return p?.environment==='local-fixture'&&sameScope(p.scope,config.scope)&&
  Array.isArray(config.cases)&&config.cases.length>0&&
  config.cases.every(c=>!c.cookieDecision&&!c.transition)&&
  Array.isArray(p.resourceGrants)&&p.resourceGrants.length>0&&
  p.resourceGrants.every(g=>Array.isArray(g.methods)&&g.methods.length===1&&g.methods[0]==='GET');
}
export function validateFixtureRestartPair(previous,next){
 const a=previous?.scope,b=next?.scope;
 if(!a||!b||!['tenantId','orderId','runId'].every(k=>id(a[k])&&id(b[k]))||
  a.tenantId!==b.tenantId||a.orderId!==b.orderId||a.runId===b.runId||
  !sameScope(next.restartOf,a)||previous.target!==next.target||
  !isDeepStrictEqual(previous.cases,next.cases)||
  !isDeepStrictEqual(fixtureViewports(previous.viewports),fixtureViewports(next.viewports))||
  !readOnly(previous)||!readOnly(next)||
  previous.permission.storeVersionDigest!==next.permission.storeVersionDigest)
  throw Error('FIXTURE_RESTART_SCOPE_INVALID');
 return true;
}
export function requireFixtureRestart(store,previous,next){
 validateFixtureRestartPair(previous,next);
 const prior=store.getFixtureProgress(previous.scope);
 if(!prior||!['stopped','failed'].includes(prior.state))throw Error('FIXTURE_RESTART_STOP_REQUIRED');
 if(store.getFixtureProgress(next.scope))throw Error('FIXTURE_RESTART_ALREADY_STARTED');
 return true;
}
// The server accepts no paths from HTTP. Both paths are supplied by the
// operator at launch and the child validates the new approval and policy.
export function createFixtureRestartSupervisor({script,previousPath,nextPath,policyPath}){
 let child=null,pending=null;
 function start(){
  if(pending&&child&&(child.exitCode!==null||child.signalCode!==null))return Promise.reject(Error('FIXTURE_RESTART_FAILED'));
  if(pending)return pending;
  pending=new Promise((resolve,reject)=>{
   child=spawn(process.execPath,[script,'--restart',nextPath,previousPath],{
    env:{...process.env,QBE_LOCAL_POLICY:policyPath},stdio:['ignore','pipe','pipe']
   });
   let output='',settled=false;
   const timer=setTimeout(()=>fail(),30000);
   function fail(){
    if(settled)return;
    settled=true;clearTimeout(timer);child?.kill('SIGTERM');reject(Error('FIXTURE_RESTART_FAILED'));
   }
   child.stdout.on('data',chunk=>{
    if(settled)return;
    output+=chunk.toString();
    if(output.length>8192)return fail();
    const m=output.match(/Local QA session: (http:\/\/127\.0\.0\.1:[1-9]\d{0,4}\/#token=[a-f0-9]{64})\r?\n/);
    if(m){settled=true;clearTimeout(timer);resolve(m[1]);}
   });
   child.stderr.resume();
   child.once('error',fail);child.once('exit',fail);
  }).catch(error=>{pending=null;throw error;});
  return pending;
 }
 async function close(){
  if(!child||child.exitCode!==null||child.signalCode!==null)return;
  const active=child;
  await new Promise(resolve=>{
   const timer=setTimeout(()=>active.kill('SIGKILL'),5000);
   active.once('exit',()=>{clearTimeout(timer);resolve();});
   active.kill('SIGTERM');
  });
 }
 return {start,close};
}
export function fixtureRestartScript(url){return fileURLToPath(url);}
