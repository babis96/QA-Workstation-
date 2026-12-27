import {createHash} from 'node:crypto';
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const identifier=value=>typeof value==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(value);
const digest=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);

// A baseline identifies the agreed checks. The store build may change between
// runs while the tenant, environment, target and baseline must remain equal.
export function comparisonIdentity(report){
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
