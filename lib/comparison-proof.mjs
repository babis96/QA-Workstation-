import {createHash,createPrivateKey,createPublicKey,sign,verify} from 'node:crypto';
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const identifier=value=>typeof value==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(value);
const digest=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);

const exact=(value,keys)=>value&&typeof value==='object'&&!Array.isArray(value)&&
 Object.keys(value).sort().join(',')===[...keys].sort().join(',');
const fail=()=>{throw Error('COMPARISON_BUILD_PROOF_INVALID');};
const buildFields=['version','purpose','tenantId','environment','baseUrl','scopeRevision','baselineDigest',
 'buildRevision','deploymentDigest','signerId','issuedAt','expiresAt'];
function publicEd25519(value){
 try{
  if(typeof value==='string'&&!value.trimStart().startsWith('-----BEGIN PUBLIC KEY-----'))fail();
  const key=value?.type==='public'?value:createPublicKey(value);
  if(key.type!=='public'||key.asymmetricKeyType!=='ed25519')fail();
  return key;
 }catch{fail();}
}
// Trust is supplied independently by the operator. Report contents cannot add keys.
export function parseBuildTrust(value){
 if(!exact(value,['version','tenantId','maxAgeMs','keys'])||value.version!==1||
  !identifier(value.tenantId)||!Number.isSafeInteger(value.maxAgeMs)||value.maxAgeMs<1||
  value.maxAgeMs>30*86400000||!Array.isArray(value.keys)||!value.keys.length||value.keys.length>32)fail();
 const trustedKeys=new Map();
 for(const entry of value.keys){
  if(!exact(entry,['signerId','publicKey'])||!identifier(entry.signerId)||trustedKeys.has(entry.signerId)||
   typeof entry.publicKey!=='string'||entry.publicKey.length>8192)fail();
  trustedKeys.set(entry.signerId,publicEd25519(entry.publicKey));
 }
 return {tenantId:value.tenantId,maxAgeMs:value.maxAgeMs,trustedKeys};
}
function verifiedBuild(receipt,expected,trust,now=Date.now()){
 const fields=buildFields;
 if(!exact(receipt,['record','signature'])||!exact(receipt.record,fields)||
  !trust||trust.tenantId!==expected.tenantId||!(trust.trustedKeys instanceof Map)||
  !Number.isSafeInteger(trust.maxAgeMs)||trust.maxAgeMs<1||trust.maxAgeMs>30*86400000||!Number.isSafeInteger(now))fail();
 const r=receipt.record;
 if(r.version!==1||r.purpose!=='qa-store-build-v1'||!digest(r.deploymentDigest)||!identifier(r.signerId)||
  !Object.keys(expected).every(k=>r[k]===expected[k])||!Number.isSafeInteger(r.issuedAt)||
  !Number.isSafeInteger(r.expiresAt)||r.issuedAt>now||r.expiresAt<=now||r.expiresAt<=r.issuedAt||
  now-r.issuedAt>trust.maxAgeMs||r.expiresAt-r.issuedAt>trust.maxAgeMs||typeof receipt.signature!=='string'||receipt.signature.length!==88)fail();
 const key=trust.trustedKeys.get(r.signerId),signature=Buffer.from(receipt.signature,'base64');
 if(!key||signature.length!==64||signature.toString('base64')!==receipt.signature)fail();
 // Fixed field order is part of the signed protocol.
 const normalized=Object.fromEntries(fields.map(k=>[k,r[k]]));
 if(!verify(null,Buffer.from(JSON.stringify(normalized)),publicEd25519(key),signature))fail();
 return r.deploymentDigest;
}

// A baseline identifies the agreed checks. The store build may change between
// runs while the tenant, environment, target and baseline must remain equal.
export function comparisonIdentity(report,{trust,requireVerifiedBuild=false}={}){
 const m=report?.metadata||{},config=report?.config?.metadata||{};
 const values=(...candidates)=>{
  const present=candidates.filter(v=>v!==undefined&&v!==null);
  if(new Set(present.map(String)).size>1)throw Error('COMPARISON_SCOPE_INVALID');
  return present[0];
 };
 const tenant=values(report?.slug,m.clientId,config.clientId);
 const environment=values(report?.environment,m.environment,config.environment);
 const target=values(report?.baseUrl,m.baseUrl,config.baseUrl);
 const revision=values(report?.scopeRevision,m.scopeRevision,config.scopeRevision);
 const baseline=values(report?.baselineDigest,m.baselineDigest,config.baselineDigest);
 const build=values(report?.buildRevision,m.buildRevision,config.buildRevision);
 if(!identifier(tenant)||!identifier(environment)||
  !(typeof revision==='string'||Number.isSafeInteger(revision))||!identifier(String(revision))||
  !digest(baseline)||!identifier(build)||typeof target!=='string')throw Error('COMPARISON_SCOPE_REQUIRED');
 let url;
 try{url=new URL(target);}catch{throw Error('COMPARISON_SCOPE_INVALID');}
 if(!['http:','https:'].includes(url.protocol)||url.username||url.password||url.search||url.hash)
  throw Error('COMPARISON_SCOPE_INVALID');
 const local=['127.0.0.1','localhost','[::1]'].includes(url.hostname)||url.hostname.endsWith('.invalid');
 const needsProof=requireVerifiedBuild||!local||['prod','production'].includes(environment.toLowerCase());
 if(needsProof||trust||report?.buildAttestation!=null){
  const deployment=verifiedBuild(report?.buildAttestation,{tenantId:tenant,environment,baseUrl:url.href,
   scopeRevision:String(revision),baselineDigest:baseline,buildRevision:build},trust);
  return {scope:hash([tenant,environment,url.href,String(revision),baseline,'qa-store-build-v1']),build:deployment};
 }
 const scope=hash([tenant,environment,url.href,String(revision),baseline]);
 return {scope,build};
}

// Retain every observed failing build so a later report from an older failing
// build cannot close a finding. Excessive history requires review.
export function recordFailureBuild(finding,build){
 if(!identifier(build))throw Error('COMPARISON_BUILD_INVALID');
 const previous=[...(finding.failureBuilds||[]),...(finding.lastFailureBuild?[finding.lastFailureBuild]:[])];
 const builds=[...new Set([...previous,build])];
 if(builds.length>128||!builds.every(identifier))throw Error('COMPARISON_BUILD_HISTORY_INVALID');
 finding.failureBuilds=builds;
 finding.lastFailureBuild=build;
}

// A previously stored failure closes only after a clean observation on a
// different store build with the same bound scope and baseline.
export function comparableProof(proof,findings,identity){
 const result=new Map();
 for(const [id,projects] of proof){
  const finding=findings[id],failedBuild=finding?.lastFailureBuild;
  if(failedBuild&&failedBuild!==identity.build&&!finding.failureBuilds?.includes(identity.build))
   result.set(id,projects);
 }
 return result;
}

// Sign only an artifact whose digest was independently supplied by the operator.
// The signer must separately establish that these bytes represent the deployed build.
export function sealBuildAttestation(bytes,claim,{privateKey,expectedDigest,now=Date.now()}={}){
 const fields=['tenantId','environment','baseUrl','scopeRevision','baselineDigest','buildRevision',
  'signerId','issuedAt','expiresAt'];
 if(!Buffer.isBuffer(bytes)||bytes.length<1||bytes.length>64000000||!exact(claim,fields)||
  !digest(expectedDigest)||hashBytes(bytes)!==expectedDigest||typeof claim.scopeRevision!=='string')fail();
 let key;
 try{
  key=privateKey?.type==='private'?privateKey:createPrivateKey(privateKey);
  if(key.asymmetricKeyType!=='ed25519')fail();
 }catch{fail();}
 const record={version:1,purpose:'qa-store-build-v1',tenantId:claim.tenantId,environment:claim.environment,
  baseUrl:claim.baseUrl,scopeRevision:claim.scopeRevision,baselineDigest:claim.baselineDigest,
  buildRevision:claim.buildRevision,deploymentDigest:expectedDigest,signerId:claim.signerId,
  issuedAt:claim.issuedAt,expiresAt:claim.expiresAt};
 const receipt={record,signature:sign(null,Buffer.from(JSON.stringify(record)),key).toString('base64')};
 const trust={tenantId:claim.tenantId,maxAgeMs:claim.expiresAt-claim.issuedAt,
  trustedKeys:new Map([[claim.signerId,createPublicKey(key)]])};
 let url;
 try{url=new URL(claim.baseUrl);if(url.href!==claim.baseUrl)fail();}catch{fail();}
 verifiedBuild(receipt,{tenantId:claim.tenantId,environment:claim.environment,baseUrl:claim.baseUrl,
  scopeRevision:claim.scopeRevision,baselineDigest:claim.baselineDigest,buildRevision:claim.buildRevision},trust,now);
 // Validate the same scope identifiers and URL constraints as a consumer.
 comparisonIdentity({slug:claim.tenantId,environment:claim.environment,baseUrl:claim.baseUrl,
  scopeRevision:claim.scopeRevision,baselineDigest:claim.baselineDigest,buildRevision:claim.buildRevision,
  buildAttestation:receipt},{trust,requireVerifiedBuild:true});
 return receipt;
}
function hashBytes(bytes){return createHash('sha256').update(bytes).digest('hex');}
