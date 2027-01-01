import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
import {collectFixtureFindings} from '../lib/qbe-fixture-findings.mjs';
const require=createRequire(import.meta.url);
const {assessAdmission}=require('../lib/qbe-discovery-admission.cjs');
const {clusterFindings}=require('../lib/qbe-finding-clusters.cjs');
const origin='http://127.0.0.1:8123';

function observedPage(links, statuses, {overflow=false,missingAlt=0}={}){
 const requests=[];
 return {
  requests,
  url:()=>origin+'/',
  evaluate:async (_fn,url)=>{
   if(url===undefined)return {links,overflow,missingAlt};
   requests.push(url);
   return Object.hasOwn(statuses,url)?statuses[url]:null;
  }
 };
}

test('QBE-015 admission denies absent authority, unsafe methods and replay',()=>{
 const base={mode:'authorized-live',permission:true,robotsAllowed:true,method:'GET'};
 for(const value of [
  {...base,mode:'archive-only'}, {...base,permission:false},
  {...base,robotsAllowed:false}, {...base,permission:'true'}, {...base,method:'POST'}
 ]) assert.equal(assessAdmission(value).allowed,false);
 for(const status of [401,403,429])assert.equal(assessAdmission({...base,status}).reason,'stop_status');
 assert.deepEqual(assessAdmission(base),assessAdmission({...base}));
 assert.equal(assessAdmission(base).reason,'external_execution_disabled');
});

test('QBE-016 fixture guard bounds methods, origin and stops after denial',async()=>{
 for(const denied of [401,403,429]){
  let routeHandler,fetches=0,aborts=0,fulfills=0;
  const context={routeWebSocket:async()=>{},route:async (_pattern,callback)=>{routeHandler=callback;}};
  await installFixtureBrowserGuard(context,origin,{requests:5,bytes:1024});
  const route=(url,method,status)=>({
   request:()=>({url:()=>url,method:()=>method}),
   abort:async()=>{aborts++;},
   fetch:async opts=>{fetches++;assert.equal(opts.maxRedirects,0);return {
    status:()=>status,body:async()=>Buffer.from('fixture'),dispose:async()=>{}
   };},
   fulfill:async()=>{fulfills++;}
  });
  await routeHandler(route(origin+'/ok','HEAD',200));
  await routeHandler(route(origin+'/no','POST',200));
  await routeHandler(route('http://127.0.0.1:8124/','GET',200));
  await routeHandler(route(origin+'/blocked','GET',denied));
  await routeHandler(route(origin+'/after','GET',200));
  assert.equal(fetches,2);
  assert.equal(fulfills,1);
  assert.equal(aborts,4);
 }
});

test('QBE-017 broken links and images keep origin, query and duplicate boundaries',async()=>{
 const links=[
  {kind:'link',url:origin+'/ok'}, {kind:'link',url:origin+'/missing#part'},
  {kind:'link',url:origin+'/missing#other'}, {kind:'image',url:origin+'/gone'},
  {kind:'link',url:origin+'/wrong?view=CANARY'}, {kind:'link',url:'https://example.invalid/x'},
  {kind:'link',url:'http://127.0.0.1:8124/other'}
 ];
 const page=observedPage(links,{[origin+'/ok']:200,[origin+'/missing']:404,[origin+'/gone']:410});
 const findings=await collectFixtureFindings(page,origin);
 assert.deepEqual(findings,[
  {rule:'broken-link',target:'/missing',status:404},
  {rule:'broken-image',target:'/gone',status:410}
 ]);
 assert.deepEqual(page.requests,[origin+'/ok',origin+'/missing',origin+'/gone']);
 assert.doesNotMatch(JSON.stringify({findings,requests:page.requests}),/CANARY|wrong/);
 const clean=observedPage([{kind:'link',url:origin+'/ok'}],{[origin+'/ok']:200});
 assert.deepEqual(await collectFixtureFindings(clean,origin),[]);
});

test('QBE-018 overflow and missing-alt controls replay and reject invalid limits',async()=>{
 const bad=observedPage([],{}, {overflow:true,missingAlt:2});
 const expected=[{rule:'horizontal-overflow',target:'viewport'},{rule:'missing-alt',target:'document',count:2}];
 assert.deepEqual(await collectFixtureFindings(bad,origin),expected);
 assert.deepEqual(await collectFixtureFindings(bad,origin),expected);
 assert.deepEqual(await collectFixtureFindings(observedPage([],{}),origin),[]);
 for(const limit of [-1,31,0.5])await assert.rejects(collectFixtureFindings(bad,origin,{maxLinks:limit}),/INVALID_FIXTURE_SCOPE/);
});

test('QBE-020 clustering retains separate evidence and always requires review',()=>{
 const finding={tenantId:'tenant',orderId:'order',runId:'run',rule:'broken-link',target:'/x',evidenceId:'one'};
 const clusters=clusterFindings([
  finding,{...finding,evidenceId:'two'},{...finding,evidenceId:'one'},
  {...finding,rule:'missing-alt'},{...finding,tenantId:'other'}
 ]);
 assert.equal(clusters.length,3);
 assert.equal(clusters[0].occurrences,3);
 assert.deepEqual(clusters[0].evidenceIds,['one','two']);
 assert.ok(clusters.every(row=>row.reviewRequired===true));
 assert.throws(()=>clusterFindings([{...finding,evidenceId:''}]),/INVALID_FINDING/);
 assert.deepEqual(clusterFindings([]),[]);
});
