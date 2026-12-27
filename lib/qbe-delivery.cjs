'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const {verifyEvidenceProvenance}=require('./qbe-evidence-provenance.cjs');
const sha=b=>createHash('sha256').update(b).digest('hex');
function inspectPackage(dir){
 dir=assertPrivatePath(dir);
 const read=name=>{const p=assertPrivatePath(path.join(dir,name));const st=fs.lstatSync(p);if(!st.isFile()||st.nlink!==1||st.size>50000000)throw Error('invalid_delivery_file');return fs.readFileSync(p)};
 const receipt=read('receipt.json');
 const manifest=JSON.parse(receipt);
 const names=['index.html','report.pdf'];
 if(Object.hasOwn(manifest,'premiumLanguage')){
  if(!['el','en'].includes(manifest.premiumLanguage))throw Error('invalid_manifest');
  names.push('premium-'+manifest.premiumLanguage+'.html','premium-'+manifest.premiumLanguage+'.pdf');
 }
 if(Object.hasOwn(manifest,'premiumLanguages')){
  if(Object.hasOwn(manifest,'premiumLanguage')||!Array.isArray(manifest.premiumLanguages)||
   [...manifest.premiumLanguages].sort().join(',')!=='el,en')throw Error('invalid_manifest');
  for(const lang of manifest.premiumLanguages)names.push('premium-'+lang+'.html','premium-'+lang+'.pdf');
 }
 if(Object.hasOwn(manifest,'evidenceFiles')){
  if(!Array.isArray(manifest.evidenceFiles)||manifest.evidenceFiles.length>30||
   new Set(manifest.evidenceFiles).size!==manifest.evidenceFiles.length)throw Error('invalid_manifest');
  for(const name of manifest.evidenceFiles){
   if(typeof name!=='string'||!/^evidence-[a-f0-9]{64}\.png$/.test(name))throw Error('invalid_manifest');
   names.push(name);
  }
 }
 if(manifest.version!==1||Object.keys(manifest.files||{}).sort().join(',')!==[...names].sort().join(','))throw Error('invalid_manifest');
 for(const name of names){
  const bytes=read(name);
  if(sha(bytes)!==manifest.files[name])throw Error('delivery_checksum_mismatch');
  if(manifest.evidenceFiles?.includes(name)&&
   (name!=='evidence-'+sha(bytes)+'.png'||!bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))))
   throw Error('invalid_evidence_file');
 }
 verifyEvidenceProvenance(manifest,read,canonicalScopeDigest);
 // The entire directory is published by rename, including any unlisted entries.
 const allowed=new Set(['receipt.json',...names]);
 if(fs.readdirSync(dir).some(name=>!allowed.has(name)))throw Error('unexpected_delivery_entry');
 return sha(receipt);
}
function requireApproval(store,scope,dir){
 const digest=inspectPackage(dir);
 if(!store.getDeliveryApproval(scope,digest))throw Error('delivery_approval_required');
 return digest;
}
function canonicalScopeDigest(value){
 function normalize(v){
 if(v===null||typeof v==='string'||typeof v==='boolean'||Number.isSafeInteger(v))return v;
 if(Array.isArray(v))return v.map(normalize);
 if(v&&Object.getPrototypeOf(v)===Object.prototype)return Object.fromEntries(Object.keys(v).sort().map(k=>[k,normalize(v[k])]));
 throw Error('invalid_test_scope');
 }
 if(!value||Array.isArray(value)||Object.getPrototypeOf(value)!==Object.prototype||!Object.keys(value).length)throw Error('invalid_test_scope');
 return sha(JSON.stringify(normalize(value)));
}
module.exports={inspectPackage,requireApproval,canonicalScopeDigest};
