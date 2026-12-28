'use strict';
const {createHash}=require('node:crypto');
const {contract,draftQuote}=require('./qbe-product-contract.cjs');
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
function list(value,max,validate){
 if(!Array.isArray(value)||!value.length||value.length>max||value.some(x=>!validate(x))||
  new Set(value).size!==value.length)throw Error('INTAKE_SCOPE_LIMIT');
 return [...value];
}
function draftIntake(input,revision=1){
 const keys=['domain','urls','skus','journeys','language','currency','environment','retests','secretReference'];
 if(!input||Object.keys(input).some(k=>!keys.includes(k))||!Number.isSafeInteger(revision)||revision<1)
  throw Error('INTAKE_INVALID');
 let root;
 try{root=new URL(input.domain);}catch{throw Error('INTAKE_DOMAIN_INVALID');}
 if(root.protocol!=='https:'||root.username||root.password||root.search||root.hash||root.pathname!=='/'||
  !root.hostname.includes('.'))throw Error('INTAKE_DOMAIN_INVALID');
 const urls=list(input.urls,30,s=>{
  try{const u=new URL(s);return u.origin===root.origin&&!u.username&&!u.password&&!u.search&&!u.hash&&u.href===s;}catch{return false;}
 });
 const skus=list(input.skus,5,s=>typeof s==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(s));
 const journeys=list(input.journeys,3,id);
 if(!['el','en'].includes(input.language)||input.currency!==contract.currency||
  !['local-fixture','staging','production'].includes(input.environment)||
  !Number.isSafeInteger(input.retests)||input.retests<0||input.retests>1||
  (input.secretReference!==undefined&&(typeof input.secretReference!=='string'||!/^secret:[a-z0-9_-]{1,64}$/.test(input.secretReference))))
  throw Error('INTAKE_INVALID');
 const scope={domains:1,languages:1,currencies:1,environments:1,urls:urls.length,skus:skus.length,
  journeys:journeys.length,retests:input.retests};
 const quote=draftQuote({sku:'ECJA-099',version:1,scope});
 const draft={version:1,revision,state:'draft',domain:root.origin,urls,skus,journeys,language:input.language,
  currency:input.currency,environment:input.environment,retests:input.retests,
  secretReference:input.secretReference??null,quote,
  deadline:{targetHours:72,startsAfter:'complete_scope_and_authorization_accepted',dueAt:null},
  saleEnabled:false};
 return {...draft,digest:hash(draft)};
}
module.exports={draftIntake};
