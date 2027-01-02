import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseSiteSource,executeLocalDiscovery,executeAuthorizedDiscovery } from '../../lib/universal-qa/site-discovery.mjs';
import { startOwnedFixture } from '../../lib/universal-qa/owned-fixture.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { startWorkspaceServer } from '../../lib/universal-qa/workspace-server.mjs';
const paths=['/site','/site/en','/site/el','/site/sitemap.xml'];
const scenario={version:1,startPath:'/site',sitemaps:['/site/sitemap.xml'],maxPages:10,allowedPaths:['/site','/site/en','/site/el'],
  expectedPaths:['/site/en','/site/el']};
function makePlan(origin,s=scenario){
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin,paths,actions:['validate'],
    environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
  return compilePlan({profile:profileFor('website'),grant,cases:[{id:'discovery',path:'/site',
    capability:'site-discovery',scenario:s,steps:[{action:'validate',target:'discoveryMismatches',compare:'equals',expected:0}]}]});
}
test('inert source parser rejects XML entities and extracts canonical and language links',()=>{
  const parsed=parseSiteSource(Buffer.from('<link rel="canonical" href="/en"><link rel="alternate" hreflang="el" href="/el"><a href="/x?a=1&amp;b=2">x</a>'),'html');
  assert.deepEqual(parsed.canonicals,['/en']);assert.deepEqual(parsed.links,['/el','/x?a=1&b=2']);
  assert.throws(()=>parseSiteSource(Buffer.from('<!DOCTYPE x [<!ENTITY x "x">]><urlset/>'),'sitemap'),/SOURCE/);
});
test('bounded discovery handles cycles, canonical aliases and rejects external links',async()=>{
  const fixture=await startOwnedFixture();
  try{
    const plan=makePlan(fixture.origin);
    const r=await executeLocalDiscovery({plan,grant:plan.grant,run:'run'});
    assert.equal(r.results[0].verdict,'PASS');
    assert.deepEqual(r.evidence[0].canonical,['/site/el','/site/en']);
    assert.ok(r.evidence[0].records.some(x=>x.rejected.external>0&&x.rejected.query>0));
    const limited=makePlan(fixture.origin,{...scenario,maxPages:2});
    const truncated=await executeLocalDiscovery({plan:limited,grant:limited.grant,run:'limited'});
    assert.equal(truncated.results[0].verdict,'INCONCLUSIVE');
    assert.ok(truncated.evidence[0].issues.some(x=>x.kind==='page_limit'));
  }finally{await fixture.close();}
});
test('discovery runs from workspace through the reserved worker',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-discovery-'));let app;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=role=>issueToken(key,{role,subject:role,tenant:'t',project:'p'});
    app=await startWorkspaceServer({stateDir:dir,port:0,fixturePort:0});
    const call=async(role,path,body)=>{
      const r=await fetch(app.url+path,{method:body===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+token(role),...(body===undefined?{}:{'content-type':'application/json'})},
        ...(body===undefined?{}:{body:JSON.stringify(body)})});return {status:r.status,body:await r.json()};
    };
    const plan=makePlan(app.fixtureOrigin);
    const saved=await call('operator','/v1/plans',{profile:'website',grant:plan.grant,cases:plan.cases});
    assert.equal(saved.status,200,JSON.stringify(saved.body));
    assert.equal((await call('operator','/v1/runs',{id:'discovery-run',planDigest:saved.body.planDigest})).status,200);
    assert.equal((await call('runner','/v1/runs/discovery-run/execute',{revision:1,driver:'discovery'})).status,202);
    let r;
    for(let i=0;i<100;i++){r=await call('operator','/v1/runs/discovery-run');
      if(!['queued','running'].includes(r.body.state))break;await new Promise(x=>setTimeout(x,50));}
    assert.equal(r.body.state,'reconciled',JSON.stringify(r.body));assert.equal(r.body.report.summary.counts.PASS,1);
  }finally{await app?.close();rmSync(dir,{recursive:true,force:true});}
});

test('authorized discovery reserves every scoped path and rejects unauthorized destinations',async()=>{
  const base=makePlan('http://127.0.0.1:12345');
  const grant={...base.grant,origin:'https://staging.example.com',environment:'staging',actions:['read']};
  const scenario={...base.cases[0].scenario};
  const plan=compilePlan({profile:profileFor('website'),grant,cases:[{id:'discovery',path:'/site',
    capability:'site-discovery',scenario,steps:[{action:'read',target:'discoveryMismatches',compare:'equals',expected:0}]}]});
  const reserved=[],requested=[];
  const request=async({path,accept})=>{
    requested.push(path);
    const map=path.endsWith('.xml');
    const body=map?'<urlset><url><loc>https://staging.example.com/site/en</loc></url><url><loc>https://staging.example.com/site/el</loc></url></urlset>':
      '<link rel="canonical" href="'+(path==='/site'?'/site/en':path)+'"><a href="/site/en">en</a><a href="/site/el">el</a><a href="https://other.example/">outside</a>';
    assert.equal(accept,map?'application/xml':'text/html');
    return {status:200,bytes:Buffer.byteLength(body),body:Buffer.from(body),contentType:map?'application/xml':'text/html',charset:'utf-8'};
  };
  const authorization={purpose:'web-source',grant,credentialFile:null,limits:{maxBytes:100000,maxRequests:10,timeoutMs:10000}};
  const r=await executeAuthorizedDiscovery({plan,grant,run:'run',authorization,reserve:p=>reserved.push(p)},{request});
  assert.equal(r.results[0].verdict,'PASS');assert.deepEqual(reserved,requested);
  assert.deepEqual([...requested].sort(),[...paths].sort());
  await assert.rejects(executeAuthorizedDiscovery({plan,grant,run:'run',authorization:{...authorization,purpose:'api'},reserve:()=>{}},{request}),/SCOPE/);
});

test('staging discovery reservations bind exact approved paths and reject replay',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-discovery-grant-'));let store;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=role=>issueToken(key,{role,subject:role,tenant:'t',project:'p'});
    store=openWorkspaceStore({file:join(dir,'state.sqlite'),key});
    const base=makePlan('http://127.0.0.1:12345');
    const grant={...base.grant,origin:'https://staging.example.com',environment:'staging',actions:['read']};
    store.registerRestGrant(token('owner'),{purpose:'web-source',grant,credentialFile:null,freeVerified:true,
      approval:{approver:'owner',reference:'approval1',approvedAt:Date.now()-1000},
      limits:{maxRequests:10,maxBytes:100000,timeoutMs:10000}});
    const plan=compilePlan({profile:profileFor('website'),grant,cases:[{id:'discovery',path:'/site',
      capability:'site-discovery',scenario:base.cases[0].scenario,
      steps:[{action:'read',target:'discoveryMismatches',compare:'equals',expected:0}]}]});
    store.savePlan(token('operator'),plan);
    const q=store.enqueue(token('operator'),{id:'run',planDigest:plan.digest});
    const lease=store.claim(token('runner'),'run',q.revision);
    assert.equal(store.reserveRestRequest(token('runner'),'run',lease.secret,'/site/en'),true);
    assert.throws(()=>store.reserveRestRequest(token('runner'),'run',lease.secret,'/site/en'),/REPLAY/);
    assert.throws(()=>store.reserveRestRequest(token('runner'),'run',lease.secret,'/about'),/SCOPE/);
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
