'use strict';
// Private, encrypted credentials for an explicitly signed read-only staging scope.
const crypto=require('node:crypto');
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&
 Object.keys(v).sort().join(',')===[...keys].sort().join(',');
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const reference=s=>typeof s==='string'&&/^secret:[a-z0-9_-]{1,64}$/.test(s);
const fail=()=>{throw Error('STAGING_SECRET_UNAVAILABLE');};
const aad=Buffer.from('qa-staging-secret-store-v1');
function validateEntries(entries){
 if(!Array.isArray(entries)||!entries.length||entries.length>128)fail();
 const seen=new Set();
 for(const e of entries){
  if(!exact(e,['scope','origin','reference','permission','kind','value','notBefore','expiresAt','revoked'])||
   !exact(e.scope,['tenantId','orderId','runId'])||!Object.values(e.scope).every(id)||!reference(e.reference)||
   e.permission!=='staging-readonly-v1'||e.kind!=='bearer'||typeof e.revoked!=='boolean'||
   typeof e.value!=='string'||e.value.length<8||e.value.length>4096||!/^[A-Za-z0-9._~+/-]+=*$/.test(e.value)||
   !Number.isSafeInteger(e.notBefore)||!Number.isSafeInteger(e.expiresAt)||e.notBefore<0||e.expiresAt<=e.notBefore)
   fail();
  let origin;try{origin=new URL(e.origin);}catch{fail();}
  if(origin.protocol!=='https:'||origin.origin!==e.origin||origin.username||origin.password)fail();
  const key=JSON.stringify([e.scope.tenantId,e.scope.orderId,e.scope.runId,e.reference]);
  if(seen.has(key))fail();seen.add(key);
 }
 return entries;
}
function sealStagingSecretStore(entries,key){
 if(!Buffer.isBuffer(key)||key.length!==32)fail();
 validateEntries(entries);
 const iv=crypto.randomBytes(12),cipher=crypto.createCipheriv('aes-256-gcm',key,iv);
 cipher.setAAD(aad);
 const plain=Buffer.from(JSON.stringify(entries));
 try{
  const ciphertext=Buffer.concat([cipher.update(plain),cipher.final()]);
  return {version:1,iv:iv.toString('base64'),tag:cipher.getAuthTag().toString('base64'),ciphertext:ciphertext.toString('base64')};
 }finally{plain.fill(0);}
}
function openStore(envelope,key){
 if(!exact(envelope,['version','iv','tag','ciphertext'])||envelope.version!==1||
  !Buffer.isBuffer(key)||key.length!==32)fail();
 const decode=(v,max)=>{
  if(typeof v!=='string'||v.length>max||!/^[A-Za-z0-9+/]+={0,2}$/.test(v))fail();
  const b=Buffer.from(v,'base64');if(b.toString('base64')!==v)fail();return b;
 };
 const iv=decode(envelope.iv,24),tag=decode(envelope.tag,24),ciphertext=decode(envelope.ciphertext,1000000);
 if(iv.length!==12||tag.length!==16)fail();
 let plain;
 try{
  const decipher=crypto.createDecipheriv('aes-256-gcm',key,iv);decipher.setAAD(aad);decipher.setAuthTag(tag);
  plain=Buffer.concat([decipher.update(ciphertext),decipher.final()]);
  return validateEntries(JSON.parse(plain.toString('utf8')));
 }catch{fail();}finally{plain?.fill(0);}
}
// Credentials are passed only to the scoped transport callback. Reload the
// protected files for each request so revocation and expiry take effect.
async function withStagingSecret({reference:ref,scope,origin,now},work){
 if(!reference(ref)||!exact(scope,['tenantId','orderId','runId'])||!Object.values(scope).every(id)||
  !Number.isSafeInteger(now)||typeof work!=='function')fail();
 const storePath=process.env.QBE_STAGING_SECRET_STORE_PATH,keyPath=process.env.QBE_STAGING_SECRET_KEY_PATH;
 if(!storePath||!keyPath||storePath===keyPath)fail();
 let key,entries;
 try{
  const {readProtectedPrivateBytes}=await import('./private-record-store.mjs');
  key=readProtectedPrivateBytes(keyPath,32);
  const envelope=JSON.parse(readProtectedPrivateBytes(storePath,1000000).toString('utf8'));
  entries=openStore(envelope,key);
 }catch{fail();}finally{key?.fill(0);}
 const matches=entries.filter(e=>e.reference===ref&&e.origin===origin&&
  ['tenantId','orderId','runId'].every(k=>e.scope[k]===scope[k]));
 if(matches.length!==1||matches[0].revoked||now<matches[0].notBefore||now>=matches[0].expiresAt)fail();
 return await work('Bearer '+matches[0].value);
}
module.exports={sealStagingSecretStore,withStagingSecret};
