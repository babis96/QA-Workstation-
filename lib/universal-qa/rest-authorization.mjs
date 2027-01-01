import { isIP } from 'node:net';
import { isAbsolute,resolve } from 'node:path';
import { grantSnapshot,identifier,freeze } from './contracts.mjs';
import { readPrivateBytes } from './private-files.mjs';

export function publicHostname(host){
  return typeof host==='string'&&host.length<=253&&!isIP(host.replace(/^\[|\]$/g,''))&&
    host.includes('.')&&host.split('.').every(x=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(x))&&
    !/(?:^|\.)(?:localhost|local|internal|test|invalid|example|onion|arpa)$/.test(host);
}
export function stagingOrigin(origin){
  let u;try{u=new URL(origin);}catch{throw Error('UQA_REST_ORIGIN');}
  if(u.protocol!=='https:'||u.origin!==origin||u.username||u.password||u.port||!publicHostname(u.hostname))
    throw Error('UQA_REST_ORIGIN');
  return u;
}
export function readBearer(file){
  const value=readPrivateBytes(file,4096).toString('utf8').trim();
  if(!/^[A-Za-z0-9._~+\/-]{1,2048}={0,2}$/.test(value))throw Error('UQA_REST_CREDENTIAL');
  return value;
}
const keys=(x,expected)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join(',')===expected;
export function restAuthorization(input,identity,now=Date.now()){
  if(!(keys(input,'approval,credentialFile,freeVerified,grant,limits')||
    keys(input,'approval,credentialFile,freeVerified,grant,limits,purpose'))||input.freeVerified!==true||
    !keys(input.approval,'approvedAt,approver,reference')||
    !keys(input.limits,'maxBytes,maxRequests,timeoutMs'))throw Error('UQA_REST_AUTHORIZATION');
  const purpose=input.purpose??'api';
  if(!['api','web-source'].includes(purpose))throw Error('UQA_REST_SCOPE');
  const g=grantSnapshot(input.grant);
  stagingOrigin(g.origin);
  if(g.tenant!==identity.tenant||g.project!==identity.project||g.environment!=='staging'||g.revoked||
    g.costCents!==0||g.revision!==1||g.actions.length!==1||g.actions[0]!=='read'||
    g.expiresAt<=now||g.expiresAt-now>30*86400000||g.paths.length>100)
    throw Error('UQA_REST_SCOPE');
  const a=input.approval;[a.approver,a.reference].forEach(identifier);
  if(!Number.isSafeInteger(a.approvedAt)||a.approvedAt<0||a.approvedAt>now)throw Error('UQA_REST_APPROVAL');
  const l=input.limits;
  if(!Number.isSafeInteger(l.maxRequests)||l.maxRequests<1||l.maxRequests>200||
    !Number.isSafeInteger(l.maxBytes)||l.maxBytes<1||l.maxBytes>5000000||
    !Number.isSafeInteger(l.timeoutMs)||l.timeoutMs<100||l.timeoutMs>30000)
    throw Error('UQA_REST_BUDGET');
  if(input.credentialFile!==null){
    const f=input.credentialFile;
    if(typeof f!=='string'||!isAbsolute(f)||resolve(f)!==f)throw Error('UQA_REST_CREDENTIAL');
    readBearer(f);
  }
  return freeze({purpose,grant:g,approval:{...a},limits:{...l},credentialFile:input.credentialFile,freeVerified:true});
}
export function publicRestAuthorization(x){
  const {credentialFile,...publicPart}=x;
  return {...publicPart,authenticated:credentialFile!==null};
}
