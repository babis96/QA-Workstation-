'use strict';
const {createHmac,timingSafeEqual}=require('node:crypto');
const transitions={draft:['reviewed','cancelled'],reviewed:['fixture-paid','cancelled'],'fixture-paid':['fixture-completed','cancelled'],'fixture-completed':[],cancelled:[]};
function advanceOrder(state,next){if(!Object.hasOwn(transitions,state)||!transitions[state].includes(next))throw Error('QBE_ORDER_TRANSITION');return {state:next,mode:'fixture',realPayment:false};}
function verifyFixtureEvent(raw,signature,key,now=Date.now()){
 if(typeof raw!=='string'||Buffer.byteLength(raw)>8192||typeof key!=='string'||key.length<32||typeof signature!=='string'||!/^[a-f0-9]{64}$/.test(signature))throw Error('QBE_INVALID_SIGNATURE');
 const expected=createHmac('sha256',key).update(raw).digest();
 if(!timingSafeEqual(expected,Buffer.from(signature,'hex')))throw Error('QBE_INVALID_SIGNATURE');
 const e=JSON.parse(raw);
 if(e.mode!=='fixture'||e.type!=='fixture.payment' || ![e.eventId,e.orderId].every(v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v))||!Number.isSafeInteger(e.timestamp)||Math.abs(now-e.timestamp)>300000||e.amountCents!==9900||e.currency!=='EUR')throw Error('QBE_INVALID_EVENT');
 return {eventId:e.eventId,orderId:e.orderId,mode:'fixture',amountCents:9900,currency:'EUR'};
}
function fixturePayment(orderId){if(typeof orderId!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(orderId))throw Error('QBE_INVALID_ORDER');return {orderId,mode:'fixture',amountCents:9900,currency:'EUR',paymentUrl:null,realPayment:false};}
function taxFixture(orderId){return {...fixturePayment(orderId),invoiceIssued:false,taxApproved:false};}
function domainAuthority(){return {verified:false,liveAuthorized:false,reason:'operator_verification_required'};}
module.exports={advanceOrder,verifyFixtureEvent,fixturePayment,taxFixture,domainAuthority};

function createFixturePaymentSession(orderId){
 const payment=fixturePayment(orderId);let committed=false,attempts=0;
 return {submit(outcome){
 if(!['success','declined','cancelled','timeout-before','timeout-after'].includes(outcome))throw Error('QBE_INVALID_OUTCOME');
 attempts++;
 if(committed)return {status:'success',replayed:true,attempts,orders:1,realPayment:false};
 if(outcome==='success'||outcome==='timeout-after')committed=true;
 return {status:outcome.startsWith('timeout')?'timeout':outcome,replayed:false,attempts,orders:Number(committed),realPayment:payment.realPayment};
 },recover(){return {status:committed?'success':'unpaid',orders:Number(committed),realPayment:false};}};
}
module.exports.createFixturePaymentSession=createFixturePaymentSession;
