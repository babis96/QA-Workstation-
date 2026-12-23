import test from 'node:test';
import assert from 'node:assert/strict';
import {planReadOnlyOperations} from './api-contract.mjs';
const spec=paths=>({openapi:'3.0.3',paths});
test('read-only and authenticated operations separated',()=>{
 const r=planReadOnlyOperations(spec({'/public':{get:{}},'/private':{get:{security:[{bearer:[]}]}},'/write':{post:{}}}));
 assert.deepEqual(r.planned,[{path:'/public',method:'GET'}]);
 assert.equal(r.excluded.find(x=>x.path==='/private').reason,'authentication-review');
 assert.equal(r.excluded.find(x=>x.path==='/write').reason,'method-not-read-only');
});
test('malformed security and parameters fail closed',()=>{
 for(const op of [{security:[null]},{security:[[]]},{security:[{bearer:'invalid'}]},{parameters:[null]},{parameters:[{}]}]){
 assert.throws(()=>planReadOnlyOperations(spec({'/x':{get:op}})),TypeError);
 }
});
test('unsafe encoded paths rejected',()=>{
 for(const path of ['/a/%2e%2e/b','/%2fhost','/a/../b','/a/%5cfoo']){
 assert.throws(()=>planReadOnlyOperations(spec({[path]:{get:{}}})),TypeError);
 }
});
