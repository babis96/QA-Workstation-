'use strict';
function scoreCandidate({status,platform,verifiedFindingCount=0}={}){
 if(!Number.isSafeInteger(verifiedFindingCount)||verifiedFindingCount<0)throw Error('QBE_INVALID_SCORE_INPUT');
 const score=(status==='recent'?30:0)+(['shopify','woocommerce'].includes(platform)?20:0)+Math.min(verifiedFindingCount,5)*10;
 return {score,purpose:'manual-review-priority',contactAuthorized:false,liveAuthorized:false};
}
const countryPolicies=Object.freeze(Object.fromEntries(['GR','IT','DE','FR','GB'].map(country=>[country,Object.freeze({country,status:'unreviewed',outreachAllowed:false})])));
function countryPolicy(country){return Object.hasOwn(countryPolicies,country)?countryPolicies[country]:{country:null,status:'unknown',outreachAllowed:false};}
function contactEligibility({country,suppressed,consent}={}){
 if(suppressed!==false)return {allowed:false,reason:'suppression_unknown_or_active'};
 if(consent!==true)return {allowed:false,reason:'consent_required'};
 return {allowed:false,reason:countryPolicy(country).status==='unknown'?'unknown_country':'country_policy_unapproved'};
}
module.exports={scoreCandidate,countryPolicy,contactEligibility};
