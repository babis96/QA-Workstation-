import {createHash} from 'node:crypto';
const hex=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const severity=['critical','high','medium','low'];
const guidance={
 productTitle:['catalog','Verify the product title against the approved catalog.'],
 sku:['catalog','Preserve the selected SKU through the cart.'],
 priceMinor:['pricing','Reconcile the displayed price with the approved quote.'],
 currency:['pricing','Use the approved currency throughout the purchase.'],
 subtotalMinor:['pricing','Reconcile the subtotal with the approved quote.'],
 discountMinor:['pricing','Apply the approved discount rule and boundaries.'],
 shippingMinor:['pricing','Apply the approved shipping rule for the selected destination.'],
 taxMinor:['pricing','Apply the approved tax and rounding policy.'],
 totalMinor:['pricing','Reconcile the total with the approved quote.'],
 stock:['inventory','Verify availability against the approved stock source.'],
 quantity:['checkout','Preserve the selected quantity in the cart.']
};
// Inputs are assembled only after the fixture, capture and any signed review
// have been verified by the staging service.
export function buildFindingReviewDesk(scope,scopeRevision,entries){
 if(!scope||!['tenantId','orderId','runId'].every(k=>typeof scope[k]==='string')||
  !hex(scopeRevision)||!Array.isArray(entries)||entries.length>5000)throw Error('REVIEW_DESK_INVALID');
 const ids=new Set();
 const rows=entries.map(({findingId,row,finding,capture,decision})=>{
  if(!hex(findingId)||ids.has(findingId)||!row||!hex(capture?.sha256)||
   (decision?.state==='approved'&&(!decision.assessment?.verified||!severity.includes(decision.assessment.severity)||
    !['medium','high'].includes(decision.assessment.confidence)||!hex(decision.evidenceSha256))))
   throw Error('REVIEW_DESK_INVALID');
  ids.add(findingId);
  const reproducible=finding?.confirmed===true&&['ui','api'].includes(finding.source);
  const state=!reproducible?'reproduction-required':decision?.state==='approved'?'approved':
   decision?.state==='rejected'?'rejected':'review-required';
  const [ownerRole,correction]=guidance[finding?.field]??['qa-triage','Reproduce the recorded observation against the approved expectation.'];
  return {findingId,caseId:row.id,engine:row.engine,viewport:row.viewport,captureSha256:capture.sha256,
   evidenceSha256:reproducible?decision?.evidenceSha256??null:null,field:finding?.field??'selector',
   source:finding?.source??'selector',expected:finding?.expected??null,actual:finding?.actual??null,
   state,severity:state==='approved'?decision.assessment.severity:'unassessed',
   confidence:state==='approved'?decision.assessment.confidence:null,
   impact:state==='approved'?decision.assessment.impact:null,ownerRole,correction,
   acceptance:{kind:reproducible?'match-approved-expectation':'reproduce-first',expected:finding?.expected??null},
   effort:{status:'not-estimated'}};
 });
 const approved=rows.filter(r=>r.state==='approved').sort((a,b)=>
  severity.indexOf(a.severity)-severity.indexOf(b.severity)||a.findingId.localeCompare(b.findingId));
 const actionPlan=[...approved,...rows.filter(r=>r.state==='review-required'),
  ...rows.filter(r=>r.state==='reproduction-required')].map((r,i)=>({
   priority:i+1,findingId:r.findingId,ownerRole:r.ownerRole,correction:r.correction,
   acceptance:r.acceptance,effort:r.effort,state:r.state,provisional:r.state!=='approved'
  }));
 const body={version:1,scope:{...scope},scopeRevision,rows,
  topPriorities:approved.slice(0,3).map(r=>({findingId:r.findingId,captureSha256:r.captureSha256,severity:r.severity})),
  actionPlan,approvedCount:approved.length,executionAuthorized:false};
 return {...body,digest:createHash('sha256').update(JSON.stringify(body)).digest('hex')};
}

// Render only for an owner-private operator workspace. No decision or
// publication is performed by this read-only preview.
export function renderFindingReviewDesk(desk,images,{offset=0,limit=25}={}){
 if(!desk?.rows||!(images instanceof Map)||!Number.isSafeInteger(offset)||offset<0||
  !Number.isSafeInteger(limit)||limit<1||limit>50)throw Error('REVIEW_DESK_INVALID');
 const escape=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const selected=desk.rows.slice(offset,offset+limit);
 let totalBytes=0;
 const sections=selected.map(r=>{
  const bytes=images.get(r.findingId);
  if(!Buffer.isBuffer(bytes)||bytes.length>16000000||(totalBytes+=bytes.length)>64000000||
   !bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))||
   createHash('sha256').update(bytes).digest('hex')!==r.captureSha256)throw Error('REVIEW_PREVIEW_CHANGED');
  return '<article><h2>'+escape(r.field)+' · '+escape(r.state)+'</h2><p>'+
   escape(r.caseId)+' · '+escape(r.engine)+' · '+escape(r.viewport?.width)+' × '+escape(r.viewport?.height)+'</p>'+
   '<p>Finding '+escape(r.findingId)+'</p><p>Evidence '+escape(r.evidenceSha256)+'</p>'+
   '<p>Expected '+escape(r.expected)+' · Observed '+escape(r.actual)+'</p>'+
   '<p>Owner role '+escape(r.ownerRole)+' · '+escape(r.correction)+'</p>'+
   '<p>Effort not estimated. Severity '+escape(r.severity)+'</p>'+
   '<img alt="Verified private capture" src="data:image/png;base64,'+bytes.toString('base64')+'"></article>';
 }).join('');
 return '<!doctype html><html lang="en"><meta charset="utf-8">'+
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'">'+
  '<title>Private finding review</title><style>body{font:16px system-ui;max-width:1000px;margin:2rem auto}article{border-top:1px solid #bbb;padding:1rem}img{max-width:100%}p{overflow-wrap:anywhere}</style>'+
  '<h1>Private finding review</h1><p>Read-only · '+escape(offset)+'–'+escape(offset+selected.length)+
  ' of '+escape(desk.rows.length)+' · '+escape(desk.digest)+'</p>'+sections+'</html>';
}
