'use strict';
// Declarative, read-only extension candidates. Only the existing signed registry can activate one.
const {createHash}=require('node:crypto');
const {adapterEvidenceDigest,adapterReviewSigningBytes}=require('./qbe-adapter-registry.cjs');
const platforms=['generic','Shopify','WooCommerce','Magento','PrestaShop'];
const capabilities=['account','cart','checkout','filters','product','search'];
const keys=(v,ks)=>v&&typeof v==='object'&&!Array.isArray(v)&&
 Object.keys(v).sort().join(',')===[...ks].sort().join(',');
const selector=s=>typeof s==='string'&&(
 /^#[a-zA-Z][a-zA-Z0-9_-]{0,80}$/.test(s)||/^\.[a-zA-Z][a-zA-Z0-9_-]{0,80}$/.test(s)||
 /^\[data-qa="[a-zA-Z][a-zA-Z0-9_-]{0,80}"\]$/.test(s));
function adapterCandidate(manifest){
 if(!keys(manifest,['apiVersion','platform','version','mode','selectors'])||manifest.apiVersion!==1||
  !platforms.includes(manifest.platform)||typeof manifest.version!=='string'||!/^v[1-9][0-9]{0,5}$/.test(manifest.version)||
  manifest.mode!=='read-only'||!keys(manifest.selectors,capabilities)||
  !capabilities.every(k=>selector(manifest.selectors[k])))throw Error('ADAPTER_SDK_MANIFEST_INVALID');
 const selectors=Object.fromEntries(capabilities.map(k=>[k,manifest.selectors[k]]));
 const digest=createHash('sha256').update(adapterReviewSigningBytes({
  platform:manifest.platform,version:manifest.version,selectors})).digest('hex');
 return Object.freeze({apiVersion:1,platform:manifest.platform,version:manifest.version,mode:'read-only',
  selectors:Object.freeze(selectors),digest});
}
function stageAdapterCandidate(registry,tenant,manifest){
 const candidate=adapterCandidate(manifest);
 if(!registry||typeof registry.stage!=='function'||typeof registry.resolve!=='function')throw Error('ADAPTER_SDK_REGISTRY_INVALID');
 const digest=registry.stage(tenant,candidate.platform,candidate.version,candidate.selectors);
 if(digest!==candidate.digest)throw Error('ADAPTER_SDK_DIGEST_MISMATCH');
 const active=registry.resolve(tenant,candidate.platform).version===candidate.version;
 return {candidateDigest:digest,version:candidate.version,active,executionAuthorized:false};
}
module.exports={adapterCandidate,stageAdapterCandidate,adapterEvidenceDigest,capabilities:Object.freeze(capabilities)};
