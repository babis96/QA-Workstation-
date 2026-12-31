import {createHash} from 'node:crypto';

// Local drafts only. Observations never authorize a checkout or a charge.
const fields={
 currency:['pricing',v=>typeof v==='string'&&/^[A-Z]{3}$/.test(v)],
 precision:['pricing',v=>Number.isSafeInteger(v)&&[0,2,3].includes(v)],
 taxBps:['tax',v=>Number.isSafeInteger(v)&&v>=0&&v<=10000],
 taxMode:['tax',v=>['inclusive','exclusive','none'].includes(v)],
 taxShipping:['tax',v=>typeof v==='boolean'],
 shippingEnabled:['shipping',v=>typeof v==='boolean'],
 freeShippingEnabled:['shipping',v=>typeof v==='boolean'],
 shippingMinor:['shipping',v=>Number.isSafeInteger(v)&&v>=0],
 freeShippingThresholdMinor:['shipping',v=>Number.isSafeInteger(v)&&v>=0],
 thresholdBasis:['shipping',v=>['before-discount','after-discount'].includes(v)],
 couponsEnabled:['coupons',v=>typeof v==='boolean'],
 couponOrder:['coupons',v=>['before-tax','after-tax'].includes(v)],
 rounding:['pricing',v=>['half-up','half-even'].includes(v)]
};
const canonical=v=>v&&typeof v==='object'&&!Array.isArray(v)
 ?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]))
 :Array.isArray(v)?v.map(canonical):v;
const hash=v=>createHash('sha256').update(JSON.stringify(canonical(v))).digest('hex');
const id=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v);
function scopeOf(scope){
 if(!scope||!id(scope.tenantId)||!id(scope.orderId))throw Error('RULE_SCOPE_INVALID');
 return {tenantId:scope.tenantId,orderId:scope.orderId};
}
function sourceOf(source){
 if(!source||Object.keys(source).sort().join(',')!=='observedAt,sha256,url'||
  !/^[a-f0-9]{64}$/.test(source.sha256)||typeof source.observedAt!=='string'||
  !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(source.observedAt)||
  !Number.isFinite(Date.parse(source.observedAt))||
  new Date(source.observedAt).toISOString().replace('.000Z','Z')!==source.observedAt)
  throw Error('RULE_SOURCE_INVALID');
 let url;try{url=new URL(source.url);}catch{throw Error('RULE_SOURCE_INVALID');}
 if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash)
  throw Error('RULE_SOURCE_INVALID');
 return {url:url.href,observedAt:source.observedAt,sha256:source.sha256};
}
export function extractRuleCandidates(scope,observations){
 const owner=scopeOf(scope);
 if(!Array.isArray(observations)||observations.length>200)throw Error('RULE_OBSERVATIONS_INVALID');
 const candidates={};
 for(const o of observations){
  if(!o||Object.keys(o).sort().join(',')!=='field,source,value'||!Object.hasOwn(fields,o.field)||
   !fields[o.field][1](o.value))throw Error('RULE_VALUE_INVALID');
  const source=sourceOf(o.source),key=JSON.stringify(o.value);
  const values=candidates[o.field]??=[];
  let row=values.find(x=>JSON.stringify(x.value)===key);
  if(!row){row={value:o.value,sources:[]};values.push(row);}
  if(!row.sources.some(s=>hash(s)===hash(source)))row.sources.push(source);
 }
 for(const values of Object.values(candidates)){
  values.sort((a,b)=>JSON.stringify(a.value).localeCompare(JSON.stringify(b.value)));
  for(const row of values)row.sources.sort((a,b)=>a.url.localeCompare(b.url)||a.observedAt.localeCompare(b.observedAt));
 }
 const draft={version:1,scope:owner,candidates,reviewRequired:true,executionAuthorized:false};
 return {...draft,digest:hash(draft)};
}
export function buildRuleQuestionnaire(scope,observations=[],answers={}){
 const draft=extractRuleCandidates(scope,observations);
 if(!answers||typeof answers!=='object'||Array.isArray(answers)||
  Object.entries(answers).some(([k,v])=>!Object.hasOwn(fields,k)||!fields[k][1](v)))
  throw Error('RULE_ANSWERS_INVALID');
 const values={},questions={};
 // Dependent fields are requested only after the parent answer is known.
 for(const k of Object.keys(fields)){
  const candidates=draft.candidates[k]??[];
  if(Object.hasOwn(answers,k))values[k]=answers[k];
  else if(candidates.length===1)values[k]=candidates[0].value;
 }
 for(const [k,[group]] of Object.entries(fields)){
  if((['shippingMinor','freeShippingThresholdMinor','thresholdBasis'].includes(k)&&values.shippingEnabled===false)||
   (k==='couponOrder'&&values.couponsEnabled===false)||
   (k==='freeShippingEnabled'&&values.shippingEnabled!==true)||
   (['freeShippingThresholdMinor','thresholdBasis'].includes(k)&&values.freeShippingEnabled===false)||
   (['taxBps','taxShipping'].includes(k)&&values.taxMode==='none'))continue;
  if(k==='freeShippingEnabled'&&!Object.hasOwn(answers,k)&&!draft.candidates[k])continue;
  const conflict=(draft.candidates[k]?.length??0)>1&&!Object.hasOwn(answers,k);
  if(!Object.hasOwn(values,k)||conflict)(questions[group]??=[]).push({field:k,reason:conflict?'conflicting-sources':'missing'});
 }
 const inconsistent=values.taxMode==='none'&&values.taxBps!==undefined&&values.taxBps!==0;
 if(inconsistent)(questions.tax??=[]).push({field:'taxBps',reason:'inconsistent-with-tax-mode'});
 // Irrelevant values must not silently influence the projected profile.
 if(values.shippingEnabled===false)for(const k of ['shippingMinor','freeShippingThresholdMinor','thresholdBasis'])delete values[k];
 if(values.shippingEnabled===false)delete values.freeShippingEnabled;
 if(values.freeShippingEnabled===false)for(const k of ['freeShippingThresholdMinor','thresholdBasis'])delete values[k];
 if(values.couponsEnabled===false)delete values.couponOrder;
 if(values.taxMode==='none'&&!inconsistent){delete values.taxBps;delete values.taxShipping;}
 const result={version:1,scope:draft.scope,sourceDigest:draft.digest,values,questions,
  reviewRequired:true,executionAuthorized:false};
 return {...result,digest:hash(result)};
}
export function projectRuleProfile(questionnaire,revision){
 if(!questionnaire||questionnaire.executionAuthorized!==false||questionnaire.reviewRequired!==true||
  !Number.isSafeInteger(revision)||revision<1||Object.keys(questionnaire.questions??{}).length)
  throw Error('RULE_REVIEW_INCOMPLETE');
 const {digest,...body}=questionnaire;
 if(hash(body)!==digest)throw Error('RULE_DRAFT_CHANGED');
 const profile={version:1,revision,scope:questionnaire.scope,questionnaireDigest:digest,
  pricing:{currency:body.values.currency,precision:body.values.precision,rounding:body.values.rounding},
  checkoutScope:{taxMode:body.values.taxMode,taxBps:body.values.taxBps??null,
   taxShipping:body.values.taxShipping??null,shippingEnabled:body.values.shippingEnabled,
   ...(body.values.freeShippingEnabled===undefined?{}:{freeShippingEnabled:body.values.freeShippingEnabled}),
   shippingMinor:body.values.shippingMinor??null,freeShippingThresholdMinor:body.values.freeShippingThresholdMinor??null,
   thresholdBasis:body.values.thresholdBasis??null,couponsEnabled:body.values.couponsEnabled,
   couponOrder:body.values.couponOrder??null},
  reviewRequired:true,executionAuthorized:false};
 return {...profile,digest:hash(profile)};
}

