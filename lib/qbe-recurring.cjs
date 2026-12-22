'use strict';
const {canonicalScopeDigest}=require('./qbe-delivery.cjs');
const DAY=86400000;
function planRecurring({state,scope,nextDue,now,previousDigest}){
 if(!['fixture-active','paused','payment-failed','cancelled'].includes(state)||!Number.isSafeInteger(now)||!Number.isSafeInteger(nextDue))throw Error('invalid_recurring_policy');
 const digest=canonicalScopeDigest(scope);
 const changed=previousDigest!==undefined&&previousDigest!==digest;
 return {scopeDigest:digest,changed,due:state==='fixture-active'&&!changed&&now>=nextDue,alert:changed?'scope_review_required':state==='payment-failed'?'payment_review_required':null,liveAuthorized:false,chargeAllowed:false,sendAllowed:false};
}
function retentionDecision({createdAt,now,days,legalHold=false}){
 if(!Number.isSafeInteger(createdAt)||!Number.isSafeInteger(now)||!Number.isSafeInteger(days)||days<1||days>90||createdAt>now||typeof legalHold!=='boolean')throw Error('invalid_retention_policy');
 return {expired:now-createdAt>=days*DAY,deleteEligible:!legalHold&&now-createdAt>=days*DAY};
}
module.exports={planRecurring,retentionDecision};
