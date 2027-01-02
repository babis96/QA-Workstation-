import test from 'node:test';
import assert from 'node:assert/strict';
import { draftPostmanReads } from '../../lib/universal-qa/postman-draft.mjs';

const grant={origin:'https://staging.example.com',paths:['/items/2']};
const collection=()=>({info:{schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},
  event:[{listen:'prerequest',script:{exec:['throw Error("never execute")']}}],
  item:[{name:'folder',item:[{request:{method:'GET',url:{raw:'{{baseUrl}}/items/{{id}}',
    query:[]},header:[{key:'Accept',value:'application/json'}]},event:[{listen:'test',script:{exec:['secret']}}]}]}]});
const selection=()=>({item:'0.0',variables:{baseUrl:grant.origin,id:'2'},status:200});
test('Postman drafts only explicit granted reads and ignores scripts',()=>{
  const result=draftPostmanReads(collection(),[selection()],grant);
  assert.equal(result.cases[0].path,'/items/2');assert.equal(result.cases[0].steps[0].expected,200);
  assert.deepEqual(result.operations,[{item:'0.0',path:'/items/2',status:200}]);
  assert.equal(result.blocked.length,0);assert.equal(result.warnings.length,2);
  assert.ok(!JSON.stringify(result).includes('never execute'));
});
test('Postman rejects unsafe methods, headers, redirects, variables and paths',()=>{
  const mutations=[
    r=>r.method='POST',r=>r.header.push({key:'Authorization',value:'secret'}),
    r=>r.url.query.push({key:'token',value:'secret'}),
    r=>r.url.raw='https://other.example/items/2',
    r=>r.url.raw='{{baseUrl}}/items/../items/{{id}}',
    r=>r.url.raw='{{baseUrl}}/items/{{$randomInt}}',
    r=>r.auth={type:'bearer'},r=>r.body={mode:'raw',raw:'payload'}];
  for(const mutate of mutations){
    const c=collection();mutate(c.item[0].item[0].request);
    const result=draftPostmanReads(c,[selection()],grant);
    assert.equal(result.cases.length,0);assert.equal(result.blocked.length,1);
  }
  const duplicate=draftPostmanReads(collection(),[selection(),selection()],grant);
  assert.equal(duplicate.cases.length,1);assert.equal(duplicate.blocked[0].reason,'UQA_POSTMAN_DUPLICATE');
  const extra=selection();extra.variables.secret='x';
  assert.equal(draftPostmanReads(collection(),[extra],grant).cases.length,0);
  assert.throws(()=>draftPostmanReads(collection(),[{...selection(),status:302}],grant),/SELECTION/);
});
