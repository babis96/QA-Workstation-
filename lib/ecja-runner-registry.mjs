import {createHash,createHmac,randomBytes,timingSafeEqual} from 'node:crypto';
import {DEFAULT_VIEWPORT,fixtureViewports,viewportKey} from './fixture-viewports.mjs';
import {t013Registration,prepareT013,runT013} from './ecja-t013-runner.mjs';
const runners=new Map([[t013Registration.caseId,Object.freeze({
 registration:t013Registration,prepare:prepareT013,execute:runT013,localId:'t013'
})]]);
// Receipts are valid within this process only. They are never external approvals.
const key=randomBytes(32);
const sign=payload=>createHmac('sha256',key).update(JSON.stringify(payload)).digest();
const engines=new Set(['chromium','firefox','webkit']);
const statuses=new Set(['expected','unexpected','skipped']);
export function findEcjaRunner(caseId){return runners.get(caseId)?.registration??null;}
export function prepareEcjaCase(caseId,args){
 const runner=runners.get(caseId);
 if(!runner)throw Error('ECJA_RUNNER_UNAVAILABLE');
 return runner.prepare(args);
}
export function runEcjaCase(caseId,args){
 const runner=runners.get(caseId);
 if(!runner)throw Error('ECJA_RUNNER_UNAVAILABLE');
 return runner.execute(args).then(result=>{
  const {audit}=result;
  if(!audit?.scope||!audit.scopeRevision||!Array.isArray(audit.results))throw Error('ECJA_AUDIT_INVALID');
  const seen=new Set();
  const executionReceipts=audit.results.map(row=>{
   const viewport=fixtureViewports([row.viewport])[0],key=row.engine+'@'+viewportKey(viewport);
   if(row.id!==runner.localId||!engines.has(row.engine)||!statuses.has(row.status)||seen.has(key))
    throw Error('ECJA_AUDIT_INVALID');
   seen.add(key);
   const payload={caseId,runnerId:runner.registration.runnerId,scope:{...audit.scope},
    scopeRevision:audit.scopeRevision,project:row.engine,viewport,status:row.status,
    evidenceSha256:createHash('sha256').update(JSON.stringify(row)).digest('hex')};
   return {payload,signature:sign(payload).toString('hex')};
  });
  return {...result,executionReceipts};
 });
}
export function verifyEcjaExecutionReceipt(receipt,{scope,scopeRevision,project,viewport=DEFAULT_VIEWPORT}={}){
 const p=receipt?.payload,runner=runners.get(p?.caseId);
 const wanted=fixtureViewports([viewport])[0];
 if(!p||!runner||p.runnerId!==runner.registration.runnerId||!scope||
  !['tenantId','orderId','runId'].every(k=>typeof scope[k]==='string'&&scope[k]===p.scope?.[k])||
  Object.keys(scope).length!==3||Object.keys(p.scope??{}).length!==3||
  typeof scopeRevision!=='string'||scopeRevision!==p.scopeRevision||
  !engines.has(project)||p.project!==project||!p.viewport||viewportKey(p.viewport)!==viewportKey(wanted)||!statuses.has(p.status)||
  typeof p.evidenceSha256!=='string'||!/^[a-f0-9]{64}$/.test(p.evidenceSha256)||
  typeof receipt.signature!=='string'||!/^[a-f0-9]{64}$/.test(receipt.signature))
  throw Error('ECJA_RECEIPT_SCOPE_MISMATCH');
 const actual=Buffer.from(receipt.signature,'hex'),expected=sign(p);
 if(!timingSafeEqual(actual,expected))throw Error('ECJA_RECEIPT_SIGNATURE_INVALID');
 return {...p};
}
