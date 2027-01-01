import { createHash,createHmac,randomBytes,randomUUID,timingSafeEqual } from 'node:crypto';
import { identifier,snapshot } from './contracts.mjs';
import { readPrivateBytes,writeNewPrivateFile } from './private-files.mjs';

export const roles=Object.freeze(['owner','operator','runner','reviewer','recipient']);
const audience='qa-workstation-2-local';
const maxLifetime=86_400_000;
function keyBytes(key){
  if(!Buffer.isBuffer(key)||key.length<32||key.length>64)throw Error('UQA_AUTH_KEY');
  return key;
}
export function createKeyFile(file){
  writeNewPrivateFile(file,randomBytes(32));
}
export function loadKey(file){return keyBytes(readPrivateBytes(file,64));}
function mac(key,input){return createHmac('sha256',keyBytes(key)).update(input).digest();}
function b64(bytes){return Buffer.from(bytes).toString('base64url');}
function claims(input){
  if(!input||Object.keys(input).sort().join(',')!==
    'aud,expiresAt,issuedAt,jti,project,role,subject,tenant')throw Error('UQA_AUTH_CLAIMS');
  [input.tenant,input.project,input.subject,input.jti].forEach(identifier);
  if(input.aud!==audience||!roles.includes(input.role)||!Number.isSafeInteger(input.issuedAt)||
    !Number.isSafeInteger(input.expiresAt)||input.expiresAt<=input.issuedAt||
    input.expiresAt-input.issuedAt>maxLifetime)throw Error('UQA_AUTH_CLAIMS');
  return snapshot(input);
}
// Issue only in a trusted operator process holding the signing key.
export function issueToken(key,{tenant,project,subject,role,ttlMs=3600000},now=Date.now()){
  if(!Number.isSafeInteger(now)||!Number.isSafeInteger(ttlMs)||ttlMs<1||ttlMs>maxLifetime)
    throw Error('UQA_AUTH_TTL');
  const payload=claims({aud:audience,tenant,project,subject,role,jti:'t-'+randomUUID(),
    issuedAt:now,expiresAt:now+ttlMs});
  const input='v1.'+b64(JSON.stringify(payload));
  return input+'.'+b64(mac(key,input));
}
export function verifyToken(key,token,now=Date.now()){
  try{
    if(typeof token!=='string'||token.length>2048||!Number.isSafeInteger(now))throw Error();
    const parts=token.split('.');
    if(parts.length!==3||parts[0]!=='v1'||!parts.slice(1).every(x=>/^[A-Za-z0-9_-]+$/.test(x)))throw Error();
    const signature=Buffer.from(parts[2],'base64url'),expected=mac(key,parts[0]+'.'+parts[1]);
    if(signature.length!==expected.length||!timingSafeEqual(signature,expected))throw Error();
    const bytes=Buffer.from(parts[1],'base64url');
    if(b64(bytes)!==parts[1]||b64(signature)!==parts[2])throw Error();
    const c=claims(JSON.parse(bytes.toString('utf8')));
    if(now<c.issuedAt||now>=c.expiresAt)throw Error();
    return Object.freeze(c);
  }catch{throw Error('UQA_AUTH_DENIED');}
}
export const tokenFingerprint=token=>createHash('sha256').update(token).digest('hex');
