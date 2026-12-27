// Reviewed legacy selector proposals. These are candidates, never action grants.
const reviews=new Map([
 [4,['search','search','known product search']],
 [5,['search','search','empty search result needs its own assertion']],
 [6,['search','search','Unicode search needs an approved input']],
 [7,['filters','filters','single facet requires a scoped control']],
 [8,['filters','filters','combined facets require separate assertions']],
 [9,['filters','filters','clearing filters requires state verification']],
 [10,['filters',null,'sorting needs an ordering assertion and a dedicated control']],
 [13,['product','product','title and price require an approved oracle']],
 [16,['product',null,'variant selection needs a variant control and SKU assertion']],
 [24,['product',null,'add-to-cart acknowledgement needs an action grant and cart observation']],
 [25,['cart','cart','approved SKU and mutation grant required']],
 [27,['cart','cart','quantity mutation requires a sandbox']],
 [31,['cart','cart','variant identity needs a scoped cart assertion']],
 [32,['cart','cart','line-sum oracle required']],
 [33,['cart','cart','currency oracle required']],
 [36,['checkout','checkout','navigation only with an approved stop']],
 [37,['checkout','checkout','guest availability needs an explicit rule']],
 [38,['account','account','credentials and account grant required']],
 [39,['checkout','checkout','required fields need an approved form contract']],
 [44,['checkout','checkout','summary comparison needs an approved cart baseline']],
 [45,['checkout','checkout','payment methods are observed without submitting']]
]);
const types={P0:'offline',P1:'read-only',P2:'approved-staging-action',P3:'sandbox',
 P4:'checkout-observation',P5:'sandbox-only',API:'api-contract',LOCAL:'local-evidence'};
export function reviewEcjaExecution(cases){
 if(!Array.isArray(cases)||cases.length!==121)throw Error('ECJA_EXECUTION_CATALOG_INVALID');
 const seen=new Set();
 const result=cases.map(c=>{
  if(!/^ECJA-T\d{3}$/.test(c.id)||seen.has(c.id)||c.specifications?.length!==6)throw Error('ECJA_EXECUTION_CATALOG_INVALID');
  seen.add(c.id);
  const scope=c.specifications[3][1],executionType=Object.hasOwn(types,scope)?types[scope]:null;
  if(!executionType)throw Error('ECJA_EXECUTION_SCOPE_UNKNOWN');
  const review=reviews.get(Number(c.id.slice(-3)));
  const mapping=review?{previousCapability:review[0],candidateCapability:review[1],
   disposition:review[1]?'candidate-only':'specific-binding-required',reason:review[2]}:null;
  const needsReview=c.specifications[1][5]==='Automated observation + review';
  const executionMode=['P3','P5'].includes(scope)?'sandbox':scope==='LOCAL'||scope==='P0'?'local':'automated';
  return {id:c.id,executionType,executionMode,executionModes:[executionMode,...(needsReview?['manual-review']:[])],scope,manualReviewRequired:needsReview,mapping,
   blockedReason:findBlock(scope,mapping,needsReview)};
 });
 if(seen.size!==121||result.filter(r=>r.mapping).length!==21)throw Error('ECJA_EXECUTION_MAPPING_MISMATCH');
 return result;
}
function findBlock(scope,mapping,review){
 if(mapping?.disposition==='specific-binding-required')return 'DEDICATED_BINDING_REQUIRED';
 if(scope==='API')return 'APPROVED_API_CONTRACT_REQUIRED';
 if(['P3','P5'].includes(scope))return 'SANDBOX_AUTHORIZATION_REQUIRED';
 if(scope==='LOCAL'||scope==='P0')return 'LOCAL_EVIDENCE_REQUIRED';
 if(review)return 'HUMAN_REVIEW_REQUIRED';
 return 'APPROVED_ORACLE_AND_CERTIFIED_RUNNER_REQUIRED';
}
