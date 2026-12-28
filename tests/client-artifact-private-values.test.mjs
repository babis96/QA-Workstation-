import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {assertClientArtifactText,assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {assertClientSummaryFields} from '../lib/client-summary-fields.mjs';
import {writePrivateExport} from '../lib/legacy-private-output.mjs';
import {archiveRun} from '../dashboard/report-evidence.mjs';

test('private header objects and pairs reject distinct markers at any depth',()=>{
 const labels=['Authorization','Set-Cookie','X-Api-Key','%43ookie'];
 for(const [i,label] of labels.entries()){
  const marker='PRIVATE_HEADER_'+i;
  for(const value of [
   {request:{headers:[[label,marker]]}},
   {request:{rawHeaders:[label,marker]}},
   {response:{headers:[{name:label,value:marker}]}},
   {headers:[{key:label,value:marker}]},
   {headers:[{header:label,value:marker}]}
  ])assert.throws(()=>assertClientArtifactValues(value),/PRIVACY_REVIEW_REQUIRED/);
 }
 assert.equal(assertClientArtifactValues({headers:[['Content-Type','application/json'],['Cookie','[REDACTED]']]}),true);
 assert.equal(assertClientArtifactValues({rawHeaders:['Content-Type','application/json','Cookie','[REDACTED]']}),true);
 assert.throws(()=>assertClientArtifactValues({rawHeaders:['Cookie']}),/PRIVATE_HEADER/);
});

test('browser cookies and storage state cannot be exported as ordinary JSON',()=>{
 for(const key of ['cookies','setCookies','cookieJar','browserCookies','storageState','localStorage','sessionStorage']){
  const value={trace:{[key]:[{name:'sid',value:'PRIVATE_STORAGE_'+key}]}};
  assert.throws(()=>assertClientArtifactValues(value),/PRIVATE_FIELD/);
  assert.equal(assertClientArtifactValues({[key]:'[REDACTED]'}),true);
 }
});

test('nested personal fields and encoded URL parameters reject private markers',()=>{
 const values=[
  {customerName:'PRIVATE_PERSON_1'},{billingAddress:'PRIVATE_ADDRESS_2'},
  {contact:{email:'buyer@merchant.test'}},{details:{phone:'+39 123 456 7890'}},
  {nested:['https%3A%2F%2Fexample.test%2Fpath%3Fopaque%3DPRIVATE_URL_5']}
 ];
 for(const value of values)assert.throws(()=>assertClientArtifactValues(value),/PRIVACY_REVIEW_REQUIRED/);
 assert.equal(assertClientArtifactValues({status:'PASS',details:{message:'Synthetic safe result'}}),true);
});

test('raw text and nested JSON reject independent privacy canaries',()=>{
 const values=[
  'Cookie'+': '+'PRIVATE_TEXT_1','Authorization'+': '+'PRIVATE_TEXT_2',
  'buyer_3@merchant.test','https%3A%2F%2Fexample.test%2F%3Fopaque%3DPRIVATE_TEXT_4'
 ];
 for(const value of values){
  assert.throws(()=>assertClientArtifactValues({outer:[{message:value}]}),/PRIVACY_REVIEW_REQUIRED/);
 }
 for(const value of values.slice(0,3))assert.throws(()=>assertClientArtifactText(value),/PRIVACY_REVIEW_REQUIRED/);
});

test('unknown client summary fields are rejected before private export',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-private-values-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const summary={runId:'123e4567-e89b-42d3-a456-426614174000',slug:'tenant_a',client:'Fixture',
  baseUrl:'http://127.0.0.1:1234/',timestamp:'2026-12-27T12:00:00Z',
  rows:[{id:'CART',status:'PASS',level:'HEALTHY'}],context:{build:'fixed',environment:'local',scopeRevision:1,
  retests:[]},hasApprovedPlan:true,plannedTotal:1,requiredIds:['CART'],decision:'GO'};
 assert.equal(assertClientSummaryFields(summary),true);
 summary.rows[0].unknown='PRIVATE_UNKNOWN_6';
 assert.throws(()=>assertClientSummaryFields(summary),/UNKNOWN_FIELD/);
 assert.throws(()=>archiveRun(dir,summary),/UNKNOWN_FIELD/);
 assert.throws(()=>writePrivateExport(path.join(dir,'summary.json'),Buffer.from(JSON.stringify({
  trace:{cookies:[{name:'sid',value:'PRIVATE_COOKIE_7'}]}})),{root:dir}),/PRIVACY_REVIEW_REQUIRED/);
 assert.deepEqual(fs.readdirSync(dir),[]);
});
