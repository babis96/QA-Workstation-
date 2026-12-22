'use strict';
const transitions=Object.freeze({discovered:['reviewed','rejected'],reviewed:['drafted','rejected'],drafted:['rejected'],rejected:[]});
function transitionLead(state,next){
 if(!Object.hasOwn(transitions,state)||!transitions[state].includes(next))throw Error('QBE_INVALID_LEAD_TRANSITION');
 return {state:next,contactAuthorized:false};
}
function reviewPolicy(policy,now=new Date()){
 if(!policy||policy.approved!==true||typeof policy.expiresAt!=='string'||!Number.isFinite(Date.parse(policy.expiresAt))||Date.parse(policy.expiresAt)<=now.getTime())return {status:'blocked',reason:'policy_missing_or_expired'};
 return {status:'manual-review-only',outreachAllowed:false};
}
function prepareManualReview({channel,bulk=false,guessedAddress=false,tracking=false}={}){
 if(channel!=='phone'||bulk!==false||guessedAddress!==false||tracking!==false)throw Error('QBE_CONTACT_METHOD_BLOCKED');
 return {channel:'phone',mode:'draft-only',contactAuthorized:false};
}
module.exports={transitionLead,reviewPolicy,prepareManualReview};
