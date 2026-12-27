import test from 'node:test';
import assert from 'node:assert/strict';
import foundation from '../lib/qbe-foundation.cjs';
test('tenant identity and authorization',()=>{
 const f=foundation;
 assert.equal(f.tenantKey('a','b','c'),'a/b/c');
 for(const x of ['..','a/b','A','','a\\b']) assert.throws(()=>f.tenantKey(x,'b','c'));
 const a={tenantId:'a',orderId:'b',runId:'c'};
 assert.equal(f.authorizeRecord(a,{...a}),true);
 for(const k of Object.keys(a)) assert.equal(f.authorizeRecord(a,{...a,[k]:'other'}),false);
 assert.equal(f.authorizeRecord(null,a),false);
});
test('zero-cost capacity guard',()=>{
 const f=foundation;
 const state={requests:0,bytes:0,active:0}, req={requests:2,bytes:10,costCents:0,freeVerified:true}, lim={requests:2,bytes:10,active:1};
 const result=f.reserveBudget(state,req,lim);
 assert.equal(result.allowed,true);
 assert.deepEqual(result.state,{requests:2,bytes:10,active:1});
 assert.equal(state.active,0);
 assert.equal(f.reserveBudget(result.state,req,lim).allowed,false);
 for(const patch of [{costCents:1},{freeVerified:false},{requests:3},{bytes:11},{bytes:NaN},{requests:-1}]) assert.equal(f.reserveBudget(state,{...req,...patch},lim).allowed,false);
});
