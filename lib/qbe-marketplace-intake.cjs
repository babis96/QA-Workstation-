'use strict';
// Draft-only marketplace intake. Never converts buyer statements into verified authority.
const fields=['stagingUrl','allowedOrigins','authorizationReference','authorizationExpiry','sku','variant','quantity','expectedSubtotal','currency','taxRule','shippingRule','couponRule','safeStop','testAccountRequired'];
function reviewMarketplaceIntake(input={},now=Date.now()){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!fields.includes(k)&&k!=='financialRules'))throw Error('QBE_UNEXPECTED_INTAKE_FIELD');
 const missing=fields.filter(k=>!Object.hasOwn(input,k)||input[k]===null||input[k]===undefined||typeof input[k]==='string'&&!input[k].trim());
 const invalid=[];
 function check(k,fn){if(!missing.includes(k)){try{if(!fn(input[k]))invalid.push(k);}catch{invalid.push(k);}}}
 function url(v){const u=new URL(v);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.hash||u.search)throw Error('invalid_url');return u;}
 check('stagingUrl',v=>typeof v==='string'&&!!url(v));
 check('allowedOrigins',v=>Array.isArray(v)&&v.length>0&&v.every(x=>typeof x==='string'&&url(x).origin===x)&&(!input.stagingUrl||v.includes(url(input.stagingUrl).origin)));
 check('quantity',v=>Number.isSafeInteger(v)&&v>0);
 check('expectedSubtotal',v=>typeof v==='string'&&/^\d+(\.\d{1,2})?$/.test(v));
 check('currency',v=>typeof v==='string'&&/^[A-Z]{3}$/.test(v));
 check('authorizationExpiry',v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v&&Date.parse(v+'T23:59:59.999Z')>=now);
 check('testAccountRequired',v=>typeof v==='boolean');
 for(const k of ['authorizationReference','sku','variant','taxRule','shippingRule','couponRule','safeStop'])check(k,v=>typeof v==='string'&&v.length<=1000);
 if(Object.hasOwn(input,'financialRules')){
 const f=input.financialRules;const keys=['currency','unitCents','maxQuantity','shippingCents','freeShippingThresholdCents','vatPercent','shippingBasis','taxMode','discountPercents'];
 const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
 if(!f||typeof f!=='object'||Object.keys(f).length!==keys.length||keys.some(k=>!Object.hasOwn(f,k))||f.currency!=='EUR'||f.currency!==input.currency||!integer(f.unitCents,0,1000000)||!integer(f.maxQuantity,1,100)||f.maxQuantity!==input.quantity||f.unitCents*f.maxQuantity!==Math.round(Number(input.expectedSubtotal)*100)||!integer(f.shippingCents,0,1000000)||!integer(f.freeShippingThresholdCents,0,100000000)||!integer(f.vatPercent,0,100)||!['before-discount','after-discount'].includes(f.shippingBasis)||f.taxMode!=='exclusive-shipping-untaxed'||input.taxRule!=='excluded'||!Array.isArray(f.discountPercents)||!f.discountPercents.length||!f.discountPercents.every(n=>integer(n,0,100)))invalid.push('financialRules');
 }
 return {state:missing.length||invalid.length?'needs_intake':'operator_review_required',missing,invalid,exceptions:['authority_verification_required','preflight_required','selectors_required','business_rules_required',...(input.testAccountRequired===true?['private_secret_setup_required']:[])],liveAuthorized:false,executionAuthorized:false,saleEnabled:false};
}
module.exports={reviewMarketplaceIntake};
