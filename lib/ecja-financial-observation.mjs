// Signed, scoped observations of the local financial fixture only.
import {createHash,createPrivateKey,createPublicKey,sign,verify} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {financialCase} from '../fixtures/ecja-financial-cases.mjs';
import {verifyFinancialEvidence} from './ecja-financial-lab.mjs';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const keys=(value,names)=>value&&typeof value==='object'&&!Array.isArray(value)&&
 Object.keys(value).sort().join(',')===[...names].sort().join(',');
const fail=()=>{throw Error('FINANCIAL_RECEIPT_INVALID');};
function metadata(value){
 if(!keys(value,['caseId','variantIndex','sessionId','engine','viewport'])||
  !/^ECJA-T\d{3}$/.test(value.caseId)||!Number.isSafeInteger(value.variantIndex)||value.variantIndex<0||
  typeof value.sessionId!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(value.sessionId)||
  !['chromium','firefox','webkit'].includes(value.engine)||!keys(value.viewport,['width','height'])||
  ![value.viewport.width,value.viewport.height].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=8192))fail();
 let variant;
 try{variant=financialCase(value.caseId).variants[value.variantIndex];}catch{fail();}
 if(!variant)fail();
 const {caseId,variantIndex,sessionId,engine,viewport}=value;
 return {scope:{tenantId:'financial',orderId:'order_'+caseId.toLowerCase(),runId:'variant_'+variantIndex},
  scopeRevision:sha(Buffer.from(JSON.stringify({caseId,variantIndex,variant}))),
  caseId,variantIndex,sessionId,engine,viewport:{width:viewport.width,height:viewport.height}};
}
function observation(bytes,meta){
 if(!Buffer.isBuffer(bytes)||bytes.length<2||bytes.length>131072)fail();
 let data;
 try{data=JSON.parse(new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes));}catch{fail();}
 if(!keys(data,['sessionId','ui','api'])||data.sessionId!==meta.sessionId||
  !keys(data.ui,['caseId','sessionId','revision','quote'])||
  !keys(data.api,['caseId','variantIndex','sessionId','revision','quote'])||
  !Buffer.from(JSON.stringify(data)).equals(bytes))fail();
 verifyFinancialEvidence(meta.caseId,meta.variantIndex,data);
 return data;
}
function edKey(value,type){
 try{
  const key=value?.type===type?value:(type==='private'?createPrivateKey(value):createPublicKey(value));
  if(key.asymmetricKeyType!=='ed25519')fail();
  return key;
 }catch{fail();}
}
export function sealFinancialObservation(bytes,input,{signerId,privateKey}={}){
 const meta=metadata(input);
 if(typeof signerId!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(signerId))fail();
 observation(bytes,meta);
 const record={version:1,kind:'local-financial-browser-observation',...meta,signerId,
  capturedAt:Date.now(),size:bytes.length,sha256:sha(bytes)};
 return {record,signature:sign(null,Buffer.from(JSON.stringify(record)),edKey(privateKey,'private')).toString('base64')};
}
export function verifyFinancialObservation(bytes,receipt,{expected,trustedKeys,now=Date.now(),maxAgeMs}={}){
 const meta=metadata(expected);
 if(!keys(receipt,['record','signature'])||!keys(receipt.record,
  ['version','kind','scope','scopeRevision','caseId','variantIndex','sessionId','engine','viewport',
   'signerId','capturedAt','size','sha256'])||!(trustedKeys instanceof Map)||
  !Number.isSafeInteger(now)||!Number.isSafeInteger(maxAgeMs)||maxAgeMs<0)fail();
 const r=receipt.record,actual=Object.fromEntries(Object.keys(meta).map(k=>[k,r[k]]));
 if(r.version!==1||r.kind!=='local-financial-browser-observation'||!isDeepStrictEqual(actual,meta)||
  typeof r.signerId!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(r.signerId)||
  !Number.isSafeInteger(r.capturedAt)||!Number.isSafeInteger(r.size)||typeof r.sha256!=='string'||
  !/^[a-f0-9]{64}$/.test(r.sha256)||typeof receipt.signature!=='string')fail();
 const key=trustedKeys.get(r.signerId);
 if(!key)throw Error('FINANCIAL_RECEIPT_UNTRUSTED');
 const sig=Buffer.from(receipt.signature,'base64');
 if(sig.length!==64||sig.toString('base64')!==receipt.signature||
  !verify(null,Buffer.from(JSON.stringify(r)),edKey(key,'public'),sig))throw Error('FINANCIAL_RECEIPT_SIGNATURE');
 if(r.capturedAt>now||now-r.capturedAt>maxAgeMs)throw Error('FINANCIAL_RECEIPT_EXPIRED');
 if(!Buffer.isBuffer(bytes)||r.size!==bytes.length||r.sha256!==sha(bytes))throw Error('FINANCIAL_RECEIPT_BYTES');
 observation(bytes,meta);
 return meta;
}
