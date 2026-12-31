'use strict';
// Commercial drafts only. The existing scoped billing ledger handles signed
// sandbox events. No payment, publication or invoice is issued here.
const {createHash}=require('node:crypto');
const {prepareIntake}=require('./qbe-intake-preparation.cjs');
const {prepareOffer}=require('./qbe-offer-draft.cjs');
const sha=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const terms=Object.freeze({
 version:1,status:'PENDING_OWNER_AND_ACCOUNTANT_REVIEW',
 payment:'MANUAL_VERIFICATION_OR_APPROVED_PROVIDER_REQUIRED',
 cancellation:'PENDING_APPROVAL',refund:'PENDING_APPROVAL',tax:'PENDING_APPROVAL',
 publication:'PENDING_APPROVAL'
});
function firstClientOffer({details,revision=1,requestId,mobile=false,termsVersion=1}={}){
 if(typeof mobile!=='boolean'||termsVersion!==terms.version||
  typeof requestId!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(requestId))
  throw Error('FIRST_CLIENT_OFFER_INVALID');
 const prepared=prepareIntake(details,revision);
 if(!prepared.ready)throw Error('FIRST_CLIENT_SCOPE_INVALID');
 const d=prepared.details;
 if(!['staging','local-fixture'].includes(d.environment)||d.journeys.length!==1||d.retests!==1)
  throw Error('FIRST_CLIENT_SCOPE_UNSUPPORTED');
 const draft=prepared.draft,offer=prepareOffer({language:d.language,origin:'inbound',requestId,scope:draft.quote.scope});
 const scope={domain:d.domain,urls:d.urls,skus:d.skus,journeys:d.journeys,
  environment:d.environment,language:d.language,currency:d.currency,
  engine:'chromium',viewports:mobile?['1440x900','390x844']:['1440x900'],retests:1};
 const copy=d.language==='el'
  ? 'Έλεγχος μίας διαδρομής checkout σε εγκεκριμένο staging, με αναφορά τεκμηρίων και έναν επανέλεγχο. Η τιμή και οι όροι τελούν υπό έγκριση.'
  : 'One checkout journey on authorized staging, an evidence-based report and one retest. Price and terms require approval.';
 const body={schema:'first-client-offer-v1',requestId,revision,intakeDigest:draft.digest,
  quote:draft.quote,scope,terms:{...terms},title:offer.title,description:copy,
  exclusions:draft.quote.exclusions,targetHours:72,retestWindowDays:30,
  deadlineStarts:'complete_scope_and_authorization_accepted',
  saleEnabled:false,paymentAllowed:false,publicationAllowed:false};
 return {...body,digest:sha(body)};
}
function invoiceMetadataDraft(offer){
 if(!offer||offer.schema!=='first-client-offer-v1')throw Error('FIRST_CLIENT_OFFER_INVALID');
 const {digest,...body}=offer;
 if(digest!==sha(body)||body.saleEnabled!==false||body.paymentAllowed!==false||body.publicationAllowed!==false)
  throw Error('FIRST_CLIENT_OFFER_INVALID');
 return {schema:'first-client-invoice-draft-v1',status:'DRAFT_NOT_ISSUED',
  offerDigest:digest,quoteDigest:body.quote.digest,sku:body.quote.sku,
  priceVersion:body.quote.version,termsVersion:body.terms.version,
  currency:body.quote.currency,indicativeAmountMinor:body.quote.priceCents,
  taxTreatment:'UNDECIDED',taxMinor:null,totalPayableMinor:null,
  issuer:null,recipient:null,invoiceNumber:null,issuedAt:null,accountantApproval:'REQUIRED'};
}
// Only pass the result of the existing verified fixture ledger. This view
// cannot establish receipt of real funds or authorize any customer action.
function assessFixturePayment(offer,account){
 invoiceMetadataDraft(offer);
 const states=['awaiting','paid','cancelled','partially-refunded','refunded'];
 if(!account||account.realPayment!==false||account.intakeDigest!==offer.intakeDigest||
  account.quoteDigest!==offer.quote.digest||account.currency!==offer.quote.currency||
  account.amountCents!==offer.quote.priceCents||!states.includes(account.state)||
  !Number.isSafeInteger(account.refundedCents)||account.refundedCents<0||
  account.refundedCents>account.amountCents||
  (['awaiting','paid','cancelled'].includes(account.state)&&account.refundedCents!==0)||
  (account.state==='partially-refunded'&&(account.refundedCents===0||account.refundedCents===account.amountCents))||
  (account.state==='refunded'&&account.refundedCents!==account.amountCents))
  throw Error('FIRST_CLIENT_BILLING_MISMATCH');
 return {scope:'synthetic-local',state:account.state,realPaymentVerified:false,executionAuthorized:false};
}
module.exports={firstClientOffer,invoiceMetadataDraft,assessFixturePayment};
