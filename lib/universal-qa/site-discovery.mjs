import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { discoverLinks } from './discovery.mjs';
import { validateSiteDiscovery } from './site-discovery-spec.mjs';
import { observation,summarize } from './results.mjs';
import { requestPinnedRest } from './authorized-rest.mjs';
import { readBearer } from './rest-authorization.mjs';

const parser=fileURLToPath(new URL('../../scripts/uqa-html-source.py',import.meta.url));
export function parseSiteSource(bytes,kind){
  if(!Buffer.isBuffer(bytes)||bytes.length>262144||!['html','sitemap'].includes(kind))throw Error('UQA_DISCOVERY_SOURCE');
  const result=spawnSync('python3',[parser,kind],{input:bytes,timeout:3000,maxBuffer:512000,encoding:'utf8'});
  if(result.status!==0||result.error)throw Error('UQA_DISCOVERY_SOURCE');
  try{return JSON.parse(result.stdout);}catch{throw Error('UQA_DISCOVERY_SOURCE');}
}
async function body(response){
  if(Number(response.headers.get('content-length'))>262144){await response.body?.cancel();throw Error('UQA_DISCOVERY_BYTES');}
  if(!response.body)return Buffer.alloc(0);
  const reader=response.body.getReader(),chunks=[];let size=0;
  try{
    for(;;){const {done,value}=await reader.read();if(done)break;
      size+=value.byteLength;if(size>262144){await reader.cancel();throw Error('UQA_DISCOVERY_BYTES');}
      chunks.push(Buffer.from(value));}
    return Buffer.concat(chunks);
  }finally{reader.releaseLock();}
}
export async function executeLocalDiscovery(options){
  if(options.grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(options.grant.origin);
  return runDiscovery(options);
}
export async function executeAuthorizedDiscovery(options,deps={}){
  const {grant,authorization,reserve}=options;
  if(grant.environment!=='staging'||authorization?.purpose!=='web-source'||
    digest(grant)!==digest(authorization.grant)||typeof reserve!=='function')throw Error('UQA_DISCOVERY_SCOPE');
  const controller=new AbortController(),signal=AbortSignal.any([controller.signal,AbortSignal.timeout(authorization.limits.timeoutMs)]);
  const poll=setInterval(()=>{try{if(options.isStopped?.())controller.abort();}catch{controller.abort();}},250);poll.unref();
  try{return await runDiscovery(options,{authorization,reserve,signal,request:deps.request||requestPinnedRest});}
  finally{clearInterval(poll);}
}
async function runDiscovery({plan,grant,run,isStopped=()=>false,transport=null},authorized=null){
  identifier(run);
  if(plan.cases.length!==1||plan.cases[0].capability!=='site-discovery')
    throw Error('UQA_DISCOVERY_DRIVER');
  if(!authorized)assertFixtureTarget(grant.origin);
  const c=plan.cases[0],base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,expected:0,comparator:'equals'};
  if(!c.executable)return freeze({results:[observation({...base,state:'blocked',reason:c.blockedReason})],evidence:[],
    summary:summarize([observation({...base,state:'blocked',reason:c.blockedReason})])});
  const s=c.scenario;validateSiteDiscovery(s,grant.paths);
  const signal=authorized?.signal??AbortSignal.timeout(15000),allowed=s.allowedPaths;
  const credential=authorized?.authorization.credentialFile?readBearer(authorized.authorization.credentialFile):null;
  let bytes=0;
  const queue=[s.startPath],seen=new Set(),canonical=new Set(),records=[],issues=[],maps=[];
  async function inspect(path,kind){
    if(isStopped()||signal.aborted)throw Error('UQA_STOPPED');
    assertAdmission(plan,grant,{url:grant.origin+path,action:authorized?'read':'validate'});
    if(authorized){
      const maxBytes=authorized.authorization.limits.maxBytes-bytes;
      if(maxBytes<1)throw Error('UQA_DISCOVERY_BYTES');
      authorized.reserve(path);
      const r=await authorized.request({origin:grant.origin,path,credential,maxBytes:Math.min(maxBytes,262144),
        signal,accept:kind==='html'?'text/html':'application/xml'});
      bytes+=r.bytes;
      if(r.status!==200||r.charset&&!['utf-8','utf8'].includes(r.charset)||
        kind==='html'&&r.contentType!=='text/html'||kind==='sitemap'&&!['application/xml','text/xml'].includes(r.contentType))
        throw Error('UQA_DISCOVERY_TYPE');
      return parseSiteSource(r.body,kind);
    }
    const response=await (transport?transport.fetch:fetch)(grant.origin+path,{method:'GET',redirect:'manual',signal});
    if(response.status!==200){await response.body?.cancel();throw Error('UQA_DISCOVERY_STATUS');}
    const type=(response.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();
    if(kind==='html'&&type!=='text/html'||kind==='sitemap'&&!['application/xml','text/xml'].includes(type)){
      await response.body?.cancel();throw Error('UQA_DISCOVERY_TYPE');}
    return parseSiteSource(await body(response),kind);
  }
  function accepted(hrefs,path){
    return discoverLinks({base:grant.origin+path,hrefs,allowedPaths:allowed,limit:500});
  }
  for(const path of s.sitemaps){
    try{
      const data=await inspect(path,'sitemap'),found=accepted(data.links,path);maps.push({path,links:found.paths,rejected:found.rejected});
      queue.push(...found.paths);
    }catch{issues.push({path,kind:'sitemap_unavailable'});}
  }
  while(queue.length&&seen.size<s.maxPages){
    const path=queue.shift();if(seen.has(path))continue;seen.add(path);
    try{
      const data=await inspect(path,'html'),found=accepted(data.links,path);
      if(data.truncated)issues.push({path,kind:'links_truncated'});
      let target=path;
      if(data.canonicals.length){
        const valid=accepted(data.canonicals,path);
        if(data.canonicals.length!==1||valid.paths.length!==1)issues.push({path,kind:'invalid_canonical'});
        else target=valid.paths[0];
      }
      canonical.add(target);records.push({path,canonical:target,links:found.paths,rejected:found.rejected});
      queue.push(...found.paths,target);
    }catch{issues.push({path,kind:'page_unavailable'});}
  }
  if(queue.some(p=>!seen.has(p)))issues.push({kind:'page_limit'});
  if(isStopped()||signal.aborted)throw Error('UQA_STOPPED');
  for(const p of s.expectedPaths)if(!canonical.has(p))issues.push({path:p,kind:'expected_missing'});
  for(const p of canonical)if(!s.expectedPaths.includes(p))issues.push({path:p,kind:'unexpected_canonical'});
  const receipt={planDigest:plan.digest,records,maps,issues,canonical:[...canonical].sort()};
  const id='ev-'+digest(receipt),incomplete=issues.some(i=>['sitemap_unavailable','page_unavailable','page_limit','links_truncated'].includes(i.kind));
  const result=observation(incomplete?{...base,state:'inconclusive',reason:'discovery_incomplete',evidence:[id]}:
    {...base,actual:issues.length,evidence:[id]});
  return freeze({results:[result],evidence:[{...receipt,id}],summary:summarize([result]),
    limitations:['Inert HTML and sitemap URL sets from explicitly scoped pages.']});
}
