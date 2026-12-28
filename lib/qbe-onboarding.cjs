'use strict';
const {draftQuote}=require('./qbe-product-contract.cjs');
function prepareOnboarding(input={}){
 const exceptions=[];
 let quote=null;
 try{quote=draftQuote({sku:'ECJA-099',version:1,scope:input.scope});}catch{exceptions.push('scope_invalid');}
 if(input.authorityVerified!==true)exceptions.push('authority_required');
 if(input.preflightPassed!==true)exceptions.push('preflight_required');
 if(input.selectorsVerified!==true)exceptions.push('selectors_required');
 if(input.businessRulesVerified!==true)exceptions.push('business_rules_required');
 if(input.secretReferenceRequired===true)exceptions.push('private_secret_setup_required');
 if(Object.keys(input).some(k=>!['scope','authorityVerified','preflightPassed','selectorsVerified','businessRulesVerified','secretReferenceRequired'].includes(k)))throw Error('QBE_UNEXPECTED_ONBOARDING_FIELD');
 return {quote,exceptions:exceptions.map(code=>({code,status:'open',owner:'operator'})),state:exceptions.length?'needs_review':'fixture_review_ready',liveAuthorized:false,executionAuthorized:false};
}
module.exports={prepareOnboarding};
