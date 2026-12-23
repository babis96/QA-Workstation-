import {createHash} from 'node:crypto';
export function createPaymentEmailSandbox(profile){
 if(profile?.mode!=='synthetic'||profile.approved!==true||typeof profile.clientId!=='string'||!/^[a-z0-9-]{1,64}$/.test(profile.clientId)) throw new Error('explicit synthetic scope required');
 const orders=new Map(),events=[];
 function pay({orderId,cents,currency,outcome}){
 if(typeof orderId!=='string'||!/^[a-z0-9-]{1,64}$/.test(orderId)||!Number.isSafeInteger(cents)||cents<=0||typeof currency!=='string'||!/^[A-Z]{3}$/.test(currency)||!['approved','declined'].includes(outcome)) throw new Error('invalid fixture payment');
 const fingerprint=createHash('sha256').update(JSON.stringify([cents,currency,outcome])).digest('hex');
 const prior=orders.get(orderId);
 if(prior){if(prior.fingerprint!==fingerprint)throw new Error('idempotency conflict');return {...prior.result};}
 const result={orderId,cents,currency,status:outcome==='approved'?'paid':'declined'};
 orders.set(orderId,{fingerprint,result});
 events.push({orderId,type:result.status});
 if(result.status==='paid')events.push({orderId,type:'confirmation-captured',recipient:'fixture@example.invalid'});
 return {...result};
 }
 return {pay,evidence:()=>({clientId:profile.clientId,mode:'synthetic',events:structuredClone(events)})};
}
