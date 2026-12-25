import test from 'node:test';
import assert from 'node:assert/strict';
import {bindAdapterCases,adapters} from '../lib/competitive-adapters.mjs';
for(const adapter of Object.keys(adapters))test('offline binding '+adapter,()=>{
 const requirements=Array.from({length:121},(_,i)=>({id:'fixture-'+i,capability:i%2?'search':'cart'}));
 const rows=bindAdapterCases(requirements,{adapter,capabilities:['search'],selectors:{search:adapters[adapter].search}});
 assert.equal(rows.length,121);assert.equal(rows.filter(r=>r.status==='candidate').length,60);assert.equal(rows.filter(r=>r.status==='blocked').length,61);assert.ok(rows.every(r=>!r.executionAuthorized));
 assert.throws(()=>bindAdapterCases([requirements[0],requirements[0]],{adapter,capabilities:[]}));
});
