import fs from 'node:fs';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import privatePath from './qbe-private-path.cjs';
import {draftOnboarding} from './competitive-onboarding.mjs';
import {detectPlatform} from './competitive-discovery.mjs';
import {canonicalDiscoveryUrl} from './fixture-discovery-facts.mjs';
import {assertClientArtifactValues} from './client-artifact-privacy.mjs';
import {uuid,readPrivateJson,writePrivateJson} from './private-record-store.mjs';
import {reviewOnboarding} from './competitive-onboarding-review.mjs';
import {exceptionDesk,recordExceptionDecision} from './competitive-exception-desk.mjs';

const capabilities=new Set(['search','filters','product','cart','checkout','account']);
const markers={Shopify:'shopify-section',WooCommerce:'woocommerce',Magento:'data-mage-init',PrestaShop:'prestashop'};
function dir(root,scope){
 if(typeof root!=='string'||!path.isAbsolute(root)||!scope||
  Object.keys(scope).sort().join(',')!=='orderId,tenantId'||
  !['tenantId','orderId'].every(k=>typeof scope[k]==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(scope[k])))
  throw Error('INVALID_SCOPE');
 return privatePath.assertPrivatePath(path.join(root,'onboarding',
  createHash('sha256').update(JSON.stringify([scope.tenantId,scope.orderId])).digest('hex')));
}
function projectObservations(input,scope,observations={}){
 // Validate the original shape before projecting only the fields used for planning.
 const draft=draftOnboarding(input,scope,observations);
 const {pages=[],signals=[]}=observations;
 const safeUrl=(value,base)=>{
  const url=canonicalDiscoveryUrl(value,base);
  if(!url)return null;
  // A numeric page parameter is the only permitted query in discovery URLs.
  const plain=new URL(url);plain.search='';
  assertClientArtifactValues(plain.href);return url;
 };
 const projected=pages.map(p=>{
  const url=safeUrl(p.url,draft.url);
  if(!url||p.capabilities.some(c=>!capabilities.has(c)))throw Error('INVALID_OBSERVATIONS');
  const links=[...new Set(p.links.map(link=>safeUrl(link,url)).filter(Boolean))].sort();
  return {url,capabilities:[...new Set(p.capabilities)].sort(),links};
 });
 const platforms=detectPlatform(signals).matches;
 return {pages:projected,signals:platforms.map(p=>markers[p])};
}
function normalizedInput(input){
 if(typeof input==='string'&&input.length>65536)throw Error('INVALID_IMPORT');
 const value=typeof input==='string'?JSON.parse(input):input;
 assertClientArtifactValues(value);
 return value;
}
function jsonNames(folder){
 if(!fs.existsSync(folder))return [];
 return fs.readdirSync(folder).filter(n=>n.endsWith('.json')&&uuid(n.slice(0,-5))).sort();
}
export function saveOnboarding(root,scope,input,observations){
 const folder=dir(root,scope),value=normalizedInput(input);
 const projected=projectObservations(value,scope,observations??{});
 const draft=draftOnboarding(value,scope,projected),id=randomUUID();
 fs.mkdirSync(folder,{recursive:true,mode:0o700});
 writePrivateJson(path.join(folder,id+'.json'),{id,input:value,observations:projected});
 return {id,...draft};
}
export function loadOnboarding(root,scope){
 const folder=dir(root,scope);
 return jsonNames(folder).map(n=>{
  const row=readPrivateJson(path.join(folder,n),2000000);
  if(!uuid(row.id)||row.id+'.json'!==n)throw Error('INVALID_RECORD');
  const value=normalizedInput(row.input),observations=projectObservations(value,scope,row.observations??{});
  return {id:row.id,...draftOnboarding(value,scope,observations)};
 });
}
export function saveOnboardingReview(root,scope,id,input){
 if(!uuid(id))throw Error('DRAFT_NOT_FOUND');
 const draft=loadOnboarding(root,scope).find(d=>d.id===id);
 if(!draft)throw Error('DRAFT_NOT_FOUND');
 const review={id:randomUUID(),...reviewOnboarding(draft,scope,input)};
 assertClientArtifactValues(review);
 const folder=privatePath.assertPrivatePath(path.join(dir(root,scope),'reviews'));
 fs.mkdirSync(folder,{recursive:true,mode:0o700});
 writePrivateJson(path.join(folder,review.id+'.json'),review,65536);
 return review;
}
export function loadOnboardingReviews(root,scope){
 const folder=privatePath.assertPrivatePath(path.join(dir(root,scope),'reviews'));
 const drafts=new Map(loadOnboarding(root,scope).map(d=>[d.id,d]));
 return jsonNames(folder).map(n=>{
  const row=readPrivateJson(path.join(folder,n),65536),draft=drafts.get(row.draftId);
  if(!uuid(row.id)||row.id+'.json'!==n||!draft)throw Error('INVALID_REVIEW');
  const expected={id:row.id,...reviewOnboarding(draft,scope,{decision:row.decision,note:row.note})};
  if(!isDeepStrictEqual(row,expected))throw Error('INVALID_REVIEW');
  assertClientArtifactValues(expected);return expected;
 });
}
export function loadExceptionDesk(root,scope,draftId){
 if(!uuid(draftId))throw Error('DRAFT_NOT_FOUND');
 const draft=loadOnboarding(root,scope).find(d=>d.id===draftId);
 if(!draft)throw Error('DRAFT_NOT_FOUND');
 const desk=exceptionDesk(draft,scope),folder=privatePath.assertPrivatePath(path.join(dir(root,scope),'exceptions'));
 const decisions=[];
 for(const n of jsonNames(folder)){
  const row=readPrivateJson(path.join(folder,n),65536);
  if(!uuid(row.id)||row.id+'.json'!==n||row.scope?.tenantId!==scope.tenantId||row.scope?.orderId!==scope.orderId)
   throw Error('INVALID_RECORD');
  if(row.draftId!==draftId||row.revision!==desk.revision)continue;
  if(typeof row.recordedAt!=='string'||!Number.isFinite(Date.parse(row.recordedAt))||
   new Date(row.recordedAt).toISOString()!==row.recordedAt)throw Error('INVALID_RECORD');
  const expected={id:row.id,...recordExceptionDecision(desk,scope,{
   exceptionId:row.exceptionId,revision:row.revision,decision:row.decision,note:row.note,operator:row.operator
  }),recordedAt:row.recordedAt};
  if(!isDeepStrictEqual(row,expected))throw Error('INVALID_RECORD');
  assertClientArtifactValues(expected);decisions.push(expected);
 }
 return {...desk,decisions};
}
export function saveExceptionDecision(root,scope,draftId,input){
 const desk=loadExceptionDesk(root,scope,draftId);
 const row={id:randomUUID(),...recordExceptionDecision(desk,scope,input)};
 assertClientArtifactValues(row);
 const folder=privatePath.assertPrivatePath(path.join(dir(root,scope),'exceptions'));
 fs.mkdirSync(folder,{recursive:true,mode:0o700});
 writePrivateJson(path.join(folder,row.id+'.json'),row,65536);
 return row;
}
