import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {withFixtureBatchBudget} from './fixture-batch-budget.mjs';
import {createRequire} from 'node:module';
import {assertFixtureTarget,installFixtureBrowserGuard} from './qbe-execution-gateway.mjs';
const require=createRequire(import.meta.url);
const {readPolicySnapshot}=require('./qbe-local-policy.cjs');
export async function withReservedRunner(target,execute,{minimumRequests=1,expectedPolicyDigest}={}) {
  const url=assertFixtureTarget(target);
  const policyPath=process.env.QBE_LOCAL_POLICY;
  if(!policyPath) throw Error('QBE_RESERVATION_POLICY_REQUIRED');
  const policy=expectedPolicyDigest===undefined?JSON.parse(fs.readFileSync(policyPath,'utf8')):
   readPolicySnapshot(expectedPolicyDigest).policy;
  const checkPolicy=()=>{if(expectedPolicyDigest!==undefined)readPolicySnapshot(expectedPolicyDigest);};
  const policyCurrent=()=>{try{checkPolicy();return true;}catch{return false;}};
  if(!path.isAbsolute(policy.storePath||'')) throw Error('QBE_ABSOLUTE_STORE_REQUIRED');
  if(!Number.isSafeInteger(minimumRequests)||minimumRequests<1||!Number.isSafeInteger(policy.request?.requests)||policy.request.requests<minimumRequests) throw Error('QBE_INVALID_REQUEST_BUDGET');
  const {openStore}=require('./qbe-store.cjs');
  const {runReservedClient}=require('./client-scheduler.cjs');
  const store=openStore(policy.storePath);
  let used=0;
  let mode=null;
  let remaining=policy.request.bytes;
  try {
    const outcome=await runReservedClient({store,scope:policy.scope,token:randomUUID(),request:policy.request,limits:policy.limits,execute:()=>execute({
      fetch:async(value,options={})=>{
        checkPolicy();
        if(store.isExecutionStopped())throw Error('QBE_EXECUTION_STOPPED');
        if(mode==='browser') throw Error('QBE_MIXED_TRANSPORT_BLOCKED');
        mode='http';
        const next=assertFixtureTarget(value);
        if(next.origin!==url.origin) throw Error('QBE_ORIGIN_MISMATCH');
        if(!['GET','HEAD'].includes(options.method||'GET')) throw Error('QBE_METHOD_BLOCKED');
        if(used>=policy.request.requests) throw Error('QBE_REQUEST_BUDGET_EXHAUSTED');
        used++;
        const response=await fetch(next,{...options,redirect:'manual'});
        if(!response.body) return response;
        const reader=response.body.getReader();
        const chunks=[];
        try {
          while(true){
            const {done,value}=await reader.read();
            if(!policyCurrent()||store.isExecutionStopped()){await reader.cancel();throw Error('QBE_EXECUTION_STOPPED');}
            if(done) break;
            if(value.byteLength>remaining){remaining=0;await reader.cancel();throw Error('QBE_BYTE_BUDGET_EXHAUSTED');}
            remaining-=value.byteLength;chunks.push(value);
          }
        } finally {reader.releaseLock();}
        return new Response(Buffer.concat(chunks),{status:response.status,statusText:response.statusText,headers:response.headers});
      },
      guard:(context,{isStopped=()=>false,sharedBudget=null,batchBudget=null,pageLimit=null,authorizeRequest=null}={})=>{
       if(mode!==null) throw Error('QBE_MIXED_TRANSPORT_BLOCKED');mode='browser';
       const stopped=()=>!policyCurrent()||store.isExecutionStopped()||isStopped();
       if(pageLimit!==null&&(!Number.isSafeInteger(pageLimit)||pageLimit<0))throw Error('QBE_INVALID_PAGE_BUDGET');
       const bounded={...policy.request,...(pageLimit===null?{}:
        {pages:Math.min(policy.request.pages??Number.MAX_SAFE_INTEGER,pageLimit)})};
       if(batchBudget){
        if(sharedBudget)throw Error('QBE_AMBIGUOUS_BUDGET');
        return withFixtureBatchBudget(batchBudget,policy.scope,bounded,(limits,usage)=>
         installFixtureBrowserGuard(context,url.href,limits,stopped,usage,authorizeRequest));
       }
       return installFixtureBrowserGuard(context,url.href,bounded,stopped,sharedBudget,authorizeRequest);
      }
    })});
    if(outcome.status!=='EXECUTED') throw Error('QBE_RESERVATION_DENIED');
    return outcome.result;
  } finally {store.close();}
}
