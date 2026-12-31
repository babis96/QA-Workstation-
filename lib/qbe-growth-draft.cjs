'use strict';
// The caller supplies evidence bytes. No addresses, tracking or transport are accepted.
const {createHash}=require('node:crypto');
const {prepareOffer}=require('./qbe-offer-draft.cjs');
const newsletter=Object.freeze({
 el:{title:'Προσχέδιο ενημέρωσης QA',body:'Ενημέρωση για τις υπηρεσίες ελέγχου eShop. Επικοινωνήστε μαζί μας αν θέλετε περισσότερες πληροφορίες.'},
 en:{title:'QA update draft',body:'An update on our eShop testing services. Contact us if you would like more information.'},
 it:{title:'Bozza aggiornamento QA',body:'Un aggiornamento sui servizi di testing eShop. Contattaci per ulteriori informazioni.'}
});
function prepareGrowthDraft(store,scope,{language,requestId,quoteScope,evidenceBytes}={}){
 if(!store||!['el','en','it'].includes(language)||typeof requestId!=='string'||
  !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(requestId)||!Buffer.isBuffer(evidenceBytes)||
  !evidenceBytes.length||evidenceBytes.length>1000000)throw Error('GROWTH_DRAFT_INVALID');
 const eligibility=store.growthEligibility(scope);
 if(!eligibility.draftAllowed)throw Error('GROWTH_DRAFT_NOT_PERMITTED');
 const evidenceSha256=createHash('sha256').update(evidenceBytes).digest('hex');
 let draft;
 if(scope.purpose==='newsletter')draft={...newsletter[language],state:'draft'};
 else{
  const origin=scope.purpose==='referral'?'referral':scope.channel==='inbound'?'inbound':'manual';
  draft=prepareOffer({language,requestId,origin,scope:quoteScope});
 }
 return {...draft,requestId,evidenceSha256,evidenceVerification:'caller-supplied',policyDigest:eligibility.policyDigest,
  consentDigest:eligibility.consentDigest,sendAllowed:false,liveAuthorized:false};
}
module.exports={prepareGrowthDraft};
