import {createPublicKey} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
export function loadReviewEvidenceTrust(file,tenantId,maxAgeMs){
 if(!id(tenantId)||!Number.isSafeInteger(maxAgeMs)||maxAgeMs<0||maxAgeMs>86400000)
  throw Error('SIGNED_TRUST_FILE_INVALID');
 const config=privatePath.readPrivateTrustJson(file);
 if(Object.keys(config).sort().join(',')!=='signers,tenantId,version'||config.version!==1||
  config.tenantId!==tenantId||!config.signers||typeof config.signers!=='object'||Array.isArray(config.signers))
  throw Error('SIGNED_TRUST_FILE_INVALID');
 const entries=Object.entries(config.signers),trustedKeys=new Map();
 if(!entries.length||entries.length>20)throw Error('SIGNED_TRUST_FILE_INVALID');
 for(const [name,pem] of entries){
  if(!id(name)||typeof pem!=='string'||!pem.startsWith('-----BEGIN PUBLIC KEY-----'))
   throw Error('SIGNED_TRUST_FILE_INVALID');
  let key;try{key=createPublicKey(pem);}catch{throw Error('SIGNED_TRUST_FILE_INVALID');}
  if(key.asymmetricKeyType!=='ed25519')throw Error('SIGNED_TRUST_FILE_INVALID');
  trustedKeys.set(name,key);
 }
 return {tenantId,trustedKeys,maxAgeMs};
}
