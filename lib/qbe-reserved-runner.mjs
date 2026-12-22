import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {createRequire} from 'node:module';
import {assertFixtureTarget,installFixtureBrowserGuard} from './qbe-execution-gateway.mjs';
const require=createRequire(import.meta.url);
export async function withReservedRunner(target,execute,{minimumRequests=1}={}) {
  const url=assertFixtureTarget(target);
  const policyPath=process.env.QBE_LOCAL_POLICY;
  if(!policyPath) throw Error('QBE_RESERVATION_POLICY_REQUIRED');
  const policy=JSON.parse(fs.readFileSync(policyPath,'utf8'));
  if(!path.isAbsolute(policy.storePath||'')) throw Error('QBE_ABSOLUTE_STORE_REQUIRED');
  if(!Number.isSafeInteger(minimumRequests)||minimumRequests<1||!Number.isSafeInteger(policy.request?.requests)||policy.request.requests<minimumRequests) throw Error('QBE_INVALID_REQUEST_BUDGET');
  const {openStore}=require('./qbe-store.cjs');
  const {runReservedClient}=require('./client-scheduler.cjs');
  const store=openStore(policy.storePath);
  let used=0;
  try {
    const outcome=await runReservedClient({store,scope:policy.scope,token:randomUUID(),request:policy.request,limits:policy.limits,execute:()=>execute({
      fetch:async(value,options={})=>{
        const next=assertFixtureTarget(value);
        if(next.origin!==url.origin) throw Error('QBE_ORIGIN_MISMATCH');
        if(!['GET','HEAD'].includes(options.method||'GET')) throw Error('QBE_METHOD_BLOCKED');
        if(used>=policy.request.requests) throw Error('QBE_REQUEST_BUDGET_EXHAUSTED');
        used++;
        return fetch(next,{...options,redirect:'manual'});
      },
      guard:context=>installFixtureBrowserGuard(context,url.href,policy.request)
    })});
    if(outcome.status!=='EXECUTED') throw Error('QBE_RESERVATION_DENIED');
    return outcome.result;
  } finally {store.close();}
}
