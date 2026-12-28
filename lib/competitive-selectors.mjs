import {createHash,createPrivateKey,createPublicKey,sign,verify} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';

const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const keys=(value,names)=>value&&typeof value==='object'&&!Array.isArray(value)&&
 Object.keys(value).sort().join(',')===[...names].sort().join(',');
const fail=()=>{throw Error('INVALID_SELECTOR_HEALING');};
function selectorText(s){return typeof s==='string'&&s.trim().length>0&&s.length<=300;}
function fingerprintOf(f,{healing=false}={}){
 if(!f||!['input','button','select','a'].includes(f.tag)||typeof f.name!=='string'||
  !f.name.trim()||f.name.length>200||!selectorText(f.selector)||
  (f.type!==undefined&&(!id(f.type)))||(f.contextSelector!==undefined&&!selectorText(f.contextSelector))||
  (f.actionKey!==undefined&&!id(f.actionKey))||
  (healing&&(!f.contextSelector||!f.actionKey)))fail();
 return {tag:f.tag,name:f.name.trim().replace(/\s+/g,' '),selector:f.selector,
  ...(f.type===undefined?{}:{type:f.type}),...(f.contextSelector===undefined?{}:{contextSelector:f.contextSelector}),
  ...(f.actionKey===undefined?{}:{actionKey:f.actionKey})};
}
// This function runs in the page. It never scrolls, focuses or activates a control.
function inspectDom({selector,fingerprint}){
 const blocked={status:'blocked',confidence:'none',executionAuthorized:false};
 const visible=e=>{
  if(!e||!e.isConnected||e.closest('[hidden],[inert]'))return false;
  for(let n=e;n instanceof Element;n=n.parentElement){
   const style=getComputedStyle(n);
   if(style.display==='none'||style.visibility!=='visible'||Number(style.opacity)===0)return false;
  }
  return [...e.getClientRects()].some(r=>r.width>0&&r.height>0);
 };
 const actionable=e=>{
  if(!visible(e)||e.matches(':disabled')||e.closest('[aria-disabled="true"]'))return false;
  const r=e.getBoundingClientRect(),left=Math.max(0,r.left),right=Math.min(innerWidth,r.right),
   top=Math.max(0,r.top),bottom=Math.min(innerHeight,r.bottom);
  if(right<=left||bottom<=top)return false;
  const hit=document.elementFromPoint((left+right)/2,(top+bottom)/2);
  return !!hit&&(hit===e||(e.contains(hit)&&!hit.closest('a,button,input,select,textarea,[role="button"]')||
   (e.contains(hit)&&hit.closest('a,button,input,select,textarea,[role="button"]')===e)));
 };
 let original;
 try{original=[...document.querySelectorAll(selector)];}catch{return fingerprint?blocked:{count:-1,visibleCount:0,actionable:false};}
 if(!fingerprint)return {count:original.length,visibleCount:original.filter(visible).length,
  actionable:original.length===1&&actionable(original[0])};
 let context=null;
 if(fingerprint.contextSelector){
  let found;try{found=[...document.querySelectorAll(fingerprint.contextSelector)];}catch{return blocked;}
  if(found.length!==1)return blocked;
  context=found[0];
 }
 const normalize=s=>String(s??'').trim().replace(/\s+/g,' ');
 const accessibleName=e=>{
  const labelled=e.getAttribute('aria-labelledby');
  if(labelled){
   const refs=labelled.trim().split(/\s+/).map(key=>document.getElementById(key));
   if(refs.some(n=>!n))return null;
   return normalize(refs.map(n=>n.textContent).join(' '));
  }
  if(e.hasAttribute('aria-label'))return normalize(e.getAttribute('aria-label'));
  if(e.labels?.length)return normalize([...e.labels].map(n=>n.textContent).join(' '));
  if(e.localName==='input'&&['button','submit','reset'].includes(e.type))return normalize(e.value);
  return normalize(e.textContent);
 };
 const matches=e=>e.localName===fingerprint.tag&&(!fingerprint.type||e.type===fingerprint.type)&&
  (!context||context.contains(e))&&(!fingerprint.actionKey||e.getAttribute('data-qa-action')===fingerprint.actionKey)&&
  accessibleName(e)===fingerprint.name&&actionable(e);
 const elements=document.querySelectorAll(fingerprint.tag);
 if(elements.length>5000)return blocked;
 const candidates=[...elements].filter(matches);
 if(original.length===1&&candidates.length===1&&original[0]===candidates[0])
  return {status:'unchanged',confidence:'exact',executionAuthorized:false};
 // A stale selector that points to any other element is never silently replaced.
 if(original.length||candidates.length!==1)return {...blocked,count:candidates.length};
 const candidate=candidates[0],elementId=candidate.id;
 if(!elementId)return blocked;
 const replacement='#'+CSS.escape(elementId);
 if(document.querySelectorAll(replacement).length!==1)return blocked;
 return {status:'review-required',candidate:replacement,confidence:'semantic-match',executionAuthorized:false};
}
export async function inspectLocator(page,selector){
 if(!selectorText(selector))fail();
 return page.evaluate(inspectDom,{selector,fingerprint:null});
}
// Inspection supplies evidence only. No action is executed or authorized.
export async function inspectSelector(page,fingerprint){
 const f=fingerprintOf(fingerprint);
 return page.evaluate(inspectDom,{selector:f.selector,fingerprint:f});
}
export function diagnoseSelectorFailure(inspection,failure){
 if(!failure||!digest(failure.id)||!['read','write'].includes(failure.operation)||
  !['passed','failed','uncertain'].includes(failure.outcome)||inspection?.executionAuthorized!==false)fail();
 if(failure.outcome==='passed')return 'healthy';
 if(failure.operation==='write'||failure.outcome==='uncertain')return 'manual-review';
 if(inspection.status==='unchanged')return 'functional-failure';
 if(inspection.status==='review-required'&&selectorText(inspection.candidate))return 'locator-drift';
 return 'inconclusive';
}
function scopeOf(scope){
 if(!keys(scope,['tenantId','orderId','runId'])||!Object.values(scope).every(id))fail();
 return {tenantId:scope.tenantId,orderId:scope.orderId,runId:scope.runId};
}
function proposalBody(input){
 const {scope,baseRevision,targetDigest,fingerprint,candidate,failure}=input||{};
 if(!Number.isSafeInteger(baseRevision)||baseRevision<1||baseRevision>=Number.MAX_SAFE_INTEGER||
  !digest(targetDigest)||!selectorText(candidate)||!keys(failure,['id','operation','outcome'])||
  !digest(failure.id)||failure.operation!=='read'||failure.outcome!=='failed')fail();
 const f=fingerprintOf(fingerprint,{healing:true});
 if(candidate===f.selector)fail();
 return {version:1,scope:scopeOf(scope),baseRevision,targetDigest,fingerprint:f,candidate,
  failure:{id:failure.id,operation:failure.operation,outcome:failure.outcome}};
}
export function createHealingProposal({scope,baseRevision,targetDigest,fingerprint,inspection,failure}){
 if(diagnoseSelectorFailure(inspection,failure)!=='locator-drift')fail();
 const body=proposalBody({scope,baseRevision,targetDigest,fingerprint,candidate:inspection.candidate,failure});
 return {...body,digest:hash(body)};
}
export function checkHealingProposal(proposal){
 if(!keys(proposal,['version','scope','baseRevision','targetDigest','fingerprint','candidate','failure','digest'])||
  proposal.version!==1)fail();
 const body=proposalBody(proposal);
 if(!isDeepStrictEqual({...body,digest:hash(body)},proposal))fail();
 return body;
}
// A separately enrolled recorder signs observations from the fresh guarded context.
// The caller must keep the private key outside the proposal and approval records.
export function recordHealingValidation(proposal,observation,{recorderId,privateKey,issuedAt=Date.now()}={}){
 const body=checkHealingProposal(proposal);
 if(!keys(observation,['selector','inspection','readOnly','freshContext'])||
  observation.selector!==body.candidate||observation.readOnly!==true||observation.freshContext!==true||
  observation.inspection?.status!=='unchanged'||observation.inspection.executionAuthorized!==false||
  !id(recorderId)||!Number.isSafeInteger(issuedAt)||issuedAt<0)fail();
 const record={version:1,proposalDigest:proposal.digest,targetDigest:body.targetDigest,
  selector:body.candidate,readOnly:true,freshContext:true,recorderId,issuedAt};
 const signature=sign(null,Buffer.from(JSON.stringify(record)),edKey(privateKey,true)).toString('base64');
 return {...record,signature,digest:hash({...record,signature})};
}
function edKey(value,privatePart){
 try{
  const k=value?.type===(privatePart?'private':'public')?value:
   (privatePart?createPrivateKey(value):createPublicKey(value));
  if(k.asymmetricKeyType!=='ed25519')fail();return k;
 }catch{fail();}
}
function checkValidation(proposal,validation,{trustedRecorderKeys,now}={}){
 const body=checkHealingProposal(proposal);
 if(!keys(validation,['version','proposalDigest','targetDigest','selector','readOnly','freshContext',
  'recorderId','issuedAt','signature','digest'])||!(trustedRecorderKeys instanceof Map)||
  !id(validation.recorderId)||!trustedRecorderKeys.has(validation.recorderId)||
  !Number.isSafeInteger(now)||!Number.isSafeInteger(validation.issuedAt)||validation.issuedAt<0||
  now<validation.issuedAt||now-validation.issuedAt>86400000||typeof validation.signature!=='string')fail();
 const record={version:1,proposalDigest:proposal.digest,targetDigest:body.targetDigest,selector:body.candidate,
  readOnly:true,freshContext:true,recorderId:validation.recorderId,issuedAt:validation.issuedAt};
 const signature=Buffer.from(validation.signature,'base64');
 if(signature.length!==64||signature.toString('base64')!==validation.signature||
  !verify(null,Buffer.from(JSON.stringify(record)),edKey(trustedRecorderKeys.get(validation.recorderId),false),signature)||
  !isDeepStrictEqual({...record,signature:validation.signature,digest:hash({...record,signature:validation.signature})},validation))fail();
}
function approvalRecord(proposal,validation,reviewerId,issuedAt,expiresAt,trustedRecorderKeys,now){
 checkHealingProposal(proposal);checkValidation(proposal,validation,{trustedRecorderKeys,now});
 if(!id(reviewerId)||reviewerId===validation.recorderId||![issuedAt,expiresAt].every(Number.isSafeInteger)||issuedAt<0||
  expiresAt<=issuedAt||expiresAt-issuedAt>86400000)fail();
 return {version:1,proposalDigest:proposal.digest,validationDigest:validation.digest,reviewerId,issuedAt,expiresAt};
}
// Invoke only after a reviewer has inspected the proposal and validation.
export function sealHealingApproval(proposal,validation,{reviewerId,privateKey,issuedAt,expiresAt,trustedRecorderKeys}){
 const record=approvalRecord(proposal,validation,reviewerId,issuedAt,expiresAt,trustedRecorderKeys,issuedAt);
 const key=edKey(privateKey,true),recorder=edKey(trustedRecorderKeys.get(validation.recorderId),false);
 if(createPublicKey(key).export({type:'spki',format:'der'}).equals(recorder.export({type:'spki',format:'der'})))fail();
 return {record,signature:sign(null,Buffer.from(JSON.stringify(record)),key).toString('base64')};
}
// Produces a new read-only revision. Original failure and selector remain in the record.
export function promoteHealingProposal(proposal,validation,approval,{scope,targetDigest,currentRevision,trustedKeys,trustedRecorderKeys,now=Date.now()}={}){
 const body=checkHealingProposal(proposal);checkValidation(proposal,validation,{trustedRecorderKeys,now});
 if(!isDeepStrictEqual(scopeOf(scope),body.scope)||targetDigest!==body.targetDigest||
  currentRevision!==body.baseRevision||!(trustedKeys instanceof Map)||!Number.isSafeInteger(now)||
  !keys(approval,['record','signature'])||!keys(approval.record,
   ['version','proposalDigest','validationDigest','reviewerId','issuedAt','expiresAt']))fail();
 const a=approval.record,record=approvalRecord(proposal,validation,a.reviewerId,a.issuedAt,a.expiresAt,trustedRecorderKeys,now);
 if(!isDeepStrictEqual(a,record)||now<a.issuedAt||now>=a.expiresAt||!trustedKeys.has(a.reviewerId)||
  typeof approval.signature!=='string')fail();
 const reviewer=edKey(trustedKeys.get(a.reviewerId),false),recorder=edKey(trustedRecorderKeys.get(validation.recorderId),false);
 if(reviewer.export({type:'spki',format:'der'}).equals(recorder.export({type:'spki',format:'der'})))fail();
 const signature=Buffer.from(approval.signature,'base64');
 if(signature.length!==64||signature.toString('base64')!==approval.signature||
  !verify(null,Buffer.from(JSON.stringify(record)),reviewer,signature))fail();
 return {version:1,revision:body.baseRevision+1,scope:body.scope,targetDigest:body.targetDigest,
  previousSelector:body.fingerprint.selector,selector:body.candidate,originalFailure:body.failure,
  proposalDigest:proposal.digest,validationDigest:validation.digest,reviewerId:a.reviewerId,
  executionAuthorized:false};
}
