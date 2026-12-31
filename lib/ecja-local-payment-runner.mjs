// Fixed synthetic payment/CRM contracts. No external provider is configurable.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {createCommerceFixture} from '../fixtures/commerce-sandbox.mjs';

const ids=Object.freeze(Array.from({length:6},(_,i)=>'ECJA-T'+String(106+i).padStart(3,'0')));
const check=(condition,code)=>{if(!condition)throw Error(code);};
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export const localPaymentCaseIds=()=>[...ids];

async function observe(id){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-payment-lab-'));
 fs.chmodSync(dir,0o700);
 let fixture,result;
 try{
  fixture=await createCommerceFixture({file:path.join(dir,'commerce.sqlite'),
   scope:{tenantId:'payment_lab',orderId:id.toLowerCase().replace('-','_'),runId:'run_'+randomUUID()}});
  const post=async(route,body)=>{
   const response=await fetch(fixture.origin+route,{method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),
    headers:{'content-type':'application/json','x-fixture-token':fixture.token},body:JSON.stringify(body)});
   return {status:response.status,body:await response.json()};
  };
  const state=()=>fixture.store.read();
  check(state().orderCount===0,'PAYMENT_INITIAL_STATE');
  const line=await post('/sandbox/line',{sku:'SKU-OPEN',quantity:1,revision:0});
  check(line.status===200&&line.body.quote.totalMinor===2073,'PAYMENT_QUOTE_ORACLE');
  const revision=line.body.revision;
  const request={key:'payment_case',revision,amountMinor:2073,currency:'EUR',outcome:'success'};
  const pay=body=>post('/sandbox/payment',body);
  if(id==='ECJA-T106'){
   const r=await pay(request);
   check(r.status===200&&r.body.state==='succeeded'&&Number.isSafeInteger(r.body.orderId)&&
    r.body.crmReceipt?.orderId===r.body.orderId&&state().orderCount===1,'PAYMENT_SUCCESS');
   result={state:r.body.state,orders:state().orderCount};
  }else if(id==='ECJA-T107'||id==='ECJA-T108'){
   const outcome=id==='ECJA-T107'?'decline':'cancel',expected=outcome==='decline'?'declined':'cancelled';
   const r=await pay({...request,outcome});
   check(r.status===200&&r.body.state===expected&&r.body.orderId===null&&r.body.crmReceipt===null&&
    state().orderCount===0&&state().quote.quantity===1,'PAYMENT_NON_SUCCESS');
   result={state:r.body.state,orders:state().orderCount};
  }else if(id==='ECJA-T109'){
   const [a,b]=await Promise.all([pay(request),pay(request)]);
   const conflict=await pay({...request,outcome:'decline'});
   check(a.status===200&&b.status===200&&a.body.orderId===b.body.orderId&&
    a.body.replayed!==b.body.replayed&&state().orderCount===1&&conflict.status===409&&
    conflict.body.error==='SANDBOX_IDEMPOTENCY_CONFLICT','PAYMENT_REPLAY');
   result={orders:state().orderCount,replay:true,conflictDenied:true};
  }else if(id==='ECJA-T110'){
   const wrong=await pay({...request,amountMinor:2072}),currency=await pay({...request,currency:'USD'});
   check(wrong.status===409&&wrong.body.error==='SANDBOX_PAYMENT_MISMATCH'&&currency.status===409&&
    state().orderCount===0,'PAYMENT_AMOUNT_DENIAL');
   const r=await pay(request);
   check(r.status===200&&r.body.amountMinor===2073&&r.body.currency==='EUR'&&state().orderCount===1,'PAYMENT_AMOUNT');
   result={amountMinor:r.body.amountMinor,currency:r.body.currency,invalidDenied:true};
  }else{
   const r=await pay(request);
   check(r.status===200&&r.body.orderId!==null,'CRM_ORDER_MISSING');
   const receipt=await post('/sandbox/crm-receipt',{orderId:r.body.orderId});
   const missing=await post('/sandbox/crm-receipt',{orderId:r.body.orderId+1});
   check(receipt.status===200&&JSON.stringify(receipt.body)===JSON.stringify(r.body.crmReceipt)&&
    receipt.body.amountMinor===2073&&receipt.body.currency==='EUR'&&receipt.body.source==='local-sandbox'&&
    missing.status===200&&missing.body===null&&state().orderCount===1,'CRM_RECEIPT_MISMATCH');
   result={receiptMatched:true,missingReceiptDenied:true,orders:state().orderCount};
  }
 }finally{
  try{if(fixture)await fixture.close();}finally{fs.rmSync(dir,{recursive:true,force:true});}
 }
 check(!fs.existsSync(dir),'PAYMENT_CLEANUP');
 const evidence={caseId:id,scope:'owned-synthetic-payment',result,cleanupVerified:true};
 return {...evidence,sha256:sha(evidence)};
}

export async function runLocalPaymentCoverage(input={}){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>k!=='ids'))
  throw Error('PAYMENT_PLAN_INVALID');
 const selected=input.ids??ids;
 if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||
  selected.some(id=>!ids.includes(id)))throw Error('PAYMENT_PLAN_INVALID');
 const rows=[];
 for(const id of selected){
  try{rows.push({id,status:'observed-local',evidence:await observe(id)});}
  catch(error){rows.push({id,status:'failed',reason:/^[A-Z_]+$/.test(error.message)?error.message:'PAYMENT_OBSERVATION_FAILED'});}
 }
 return {version:1,scope:'owned-synthetic-payment',complete:rows.every(r=>r.status==='observed-local'),
  independentlyCertified:false,releaseAuthorized:false,rows};
}
