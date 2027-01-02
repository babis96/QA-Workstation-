import {inspectFixtureTls} from './fixture-hygiene.mjs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {withFixtureBatchBudget} from './fixture-batch-budget.mjs';
import {createRequire} from 'node:module';
import {assertFixtureTarget,installFixtureBrowserGuard} from './qbe-execution-gateway.mjs';
const require=createRequire(import.meta.url);
const {readPolicySnapshot}=require('./qbe-local-policy.cjs');
export async function withReservedRunner(target,execute,{minimumRequests=1,expectedPolicyDigest,requireTargetBinding=false}={}) {
  const url=assertFixtureTarget(target);
  const snapshot=readPolicySnapshot(expectedPolicyDigest),policy=snapshot.policy;
  if((requireTargetBinding||policy.targetOrigin!==undefined)&&policy.targetOrigin!==url.origin)
   throw Error('QBE_TARGET_BINDING_REQUIRED');
  const checkPolicy=()=>readPolicySnapshot(snapshot.digest);
  const policyCurrent=()=>{try{checkPolicy();return true;}catch{return false;}};
  if(!path.isAbsolute(policy.storePath||'')) throw Error('QBE_ABSOLUTE_STORE_REQUIRED');
  if(!Number.isSafeInteger(minimumRequests)||minimumRequests<1||!Number.isSafeInteger(policy.request?.requests)||policy.request.requests<minimumRequests) throw Error('QBE_INVALID_REQUEST_BUDGET');
  const {openStore}=require('./qbe-store.cjs');
  const {runReservedClient}=require('./client-scheduler.cjs');
  const store=openStore(policy.storePath);
  let hostStore,hostMonitor;
  let used=0;
  let mode=null,browserBatch=null;
  let remaining=policy.request.bytes;
  let httpStopped=false,httpTail=Promise.resolve(),parallelHttp=0;
  try {
    if(policy.hostStopStorePath!==undefined){
      if(!path.isAbsolute(policy.hostStopStorePath)||path.resolve(policy.hostStopStorePath)===path.resolve(policy.storePath))
       throw Error('HOST_STOP_STORE_INVALID');
      hostStore=require('./qbe-host-stop.cjs').openHostStopStore(policy.hostStopStorePath);
      hostMonitor=require('./fixture-stop-monitor.cjs').createFixtureStopMonitor(hostStore);
    }
    const outcome=await runReservedClient({store,scope:policy.scope,token:randomUUID(),request:policy.request,limits:policy.limits,execute:monitor=>execute({
      scope:Object.freeze({...policy.scope}),
      check:()=>{checkPolicy();monitor.check();hostMonitor?.check();},
      fetch:async(value,options={})=>{
        const {parallel=false,...fetchOptions}=options;
        if(parallel!==false&&parallel!==true)throw Error('QBE_HTTP_PARALLEL_INVALID');
        if(parallel&&parallelHttp>=8)throw Error('QBE_HTTP_PARALLEL_LIMIT');
        let release=()=>{};
        if(parallel)parallelHttp++;
        else{
          const previous=httpTail;
          httpTail=new Promise(resolve=>{release=resolve;});
          await previous;
        }
        try{
        if(httpStopped)throw Error('QBE_HTTP_STOPPED');
        checkPolicy();
        monitor.check();hostMonitor?.check();
        if(mode==='browser') throw Error('QBE_MIXED_TRANSPORT_BLOCKED');
        mode='http';
        const next=assertFixtureTarget(value);
        if(next.origin!==url.origin) throw Error('QBE_ORIGIN_MISMATCH');
        if(!['GET','HEAD'].includes(options.method||'GET')) throw Error('QBE_METHOD_BLOCKED');
        if(used>=policy.request.requests) throw Error('QBE_REQUEST_BUDGET_EXHAUSTED');
        used++;
        try{
        const signals=[monitor.signal,...(hostMonitor?[hostMonitor.signal]:[]),...(options.signal?[options.signal]:[])];
        const signal=signals.length===1?signals[0]:AbortSignal.any(signals);
        const response=await fetch(next,{...fetchOptions,signal,redirect:'manual'});
        if(response.status>=300&&response.status<400){
          httpStopped=true;
          if(response.body)await response.body.cancel();
          throw Error('QBE_HTTP_REDIRECT_BLOCKED');
        }
        if([401,403,429].includes(response.status)){
          httpStopped=true;
          if(response.body)await response.body.cancel();
          return new Response(null,{status:response.status,statusText:response.statusText});
        }
        if(!response.body) return response;
        const reader=response.body.getReader();
        const chunks=[];
        try {
          while(true){
            const {done,value}=await reader.read();
            if(!policyCurrent()||monitor.isStopped()||hostMonitor?.isStopped()){await reader.cancel();throw Error('QBE_EXECUTION_STOPPED');}
            if(done) break;
            if(value.byteLength>remaining){remaining=0;await reader.cancel();throw Error('QBE_BYTE_BUDGET_EXHAUSTED');}
            remaining-=value.byteLength;chunks.push(value);
          }
        } finally {reader.releaseLock();}
        return new Response([204,205,304].includes(response.status)?null:Buffer.concat(chunks),
          {status:response.status,statusText:response.statusText,headers:response.headers});
        }catch(error){monitor.check();hostMonitor?.check();throw error;}
        }finally{release();if(parallel)parallelHttp--;}
      },
      inspectTls:async value=>{
        const previous=httpTail;let release;
        httpTail=new Promise(resolve=>{release=resolve;});
        await previous;
        try{
        if(httpStopped)throw Error('QBE_HTTP_STOPPED');
        checkPolicy();monitor.check();hostMonitor?.check();
        if(mode==='browser')throw Error('QBE_MIXED_TRANSPORT_BLOCKED');mode='http';
        const next=assertFixtureTarget(value);
        if(next.origin!==url.origin||next.protocol!=='https:')throw Error('QBE_ORIGIN_MISMATCH');
        if(used>=policy.request.requests)throw Error('QBE_REQUEST_BUDGET_EXHAUSTED');
        used++;
        try{
         const result=await inspectFixtureTls(next.href,hostMonitor?AbortSignal.any([monitor.signal,hostMonitor.signal]):monitor.signal);
         checkPolicy();monitor.check();hostMonitor?.check();
         return result;
        }
        catch(error){monitor.check();hostMonitor?.check();throw error;}
        }finally{release();}
      },
      guard:(context,{isStopped=()=>false,sharedBudget=null,batchBudget=null,pageLimit=null,requestLimit=null,byteLimit=null,durationLimitMs=null,authorizeRequest=null}={})=>{
       if(mode!==null&&(mode!=='browser'||!batchBudget||browserBatch!==batchBudget))
        throw Error('QBE_MIXED_TRANSPORT_BLOCKED');
       mode='browser';browserBatch=batchBudget||null;
       monitor.bindContext(context);hostMonitor?.bindContext(context);
       const stopped=()=>!policyCurrent()||monitor.isStopped()||hostMonitor?.isStopped()||isStopped();
       if(pageLimit!==null&&(!Number.isSafeInteger(pageLimit)||pageLimit<0))throw Error('QBE_INVALID_PAGE_BUDGET');
       if([requestLimit,byteLimit,durationLimitMs].some(n=>n!==null&&(!Number.isSafeInteger(n)||n<1)))throw Error('QBE_INVALID_TRANSPORT_BUDGET');
       const bounded={...policy.request,...(pageLimit===null?{}:
        {pages:Math.min(policy.request.pages??Number.MAX_SAFE_INTEGER,pageLimit)})};
       for(const [key,limit] of [['requests',requestLimit],['bytes',byteLimit],['durationMs',durationLimitMs]])
        if(limit!==null)bounded[key]=Math.min(bounded[key]??Number.MAX_SAFE_INTEGER,limit);
       if(batchBudget){
        if(sharedBudget)throw Error('QBE_AMBIGUOUS_BUDGET');
        return withFixtureBatchBudget(batchBudget,policy.scope,bounded,(limits,usage)=>
         installFixtureBrowserGuard(context,url.href,limits,stopped,usage,authorizeRequest));
       }
       return installFixtureBrowserGuard(context,url.href,bounded,stopped,sharedBudget,authorizeRequest);
      }
    })});
    checkPolicy();hostMonitor?.check();
    if(outcome.status!=='EXECUTED') throw Error('QBE_RESERVATION_DENIED');
    return outcome.result;
  } catch(error){hostMonitor?.check();throw error;}
  finally {hostMonitor?.close();hostStore?.close();store.close();}
}
