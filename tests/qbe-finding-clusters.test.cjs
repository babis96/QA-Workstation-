const test=require('node:test');
const assert=require('node:assert/strict');
const {clusterFindings}=require('../lib/qbe-finding-clusters.cjs');
test('clusters preserve evidence and isolate tenant order and run',()=>{
 const f={tenantId:'a',orderId:'o',runId:'r',rule:'broken-link',target:'/fixture',evidenceId:'e1'};
 const g=clusterFindings([f,{...f,evidenceId:'e2'},{...f,tenantId:'b'},{...f,runId:'r2'}]);
 assert.equal(g.length,3);assert.deepEqual(g[0].evidenceIds,['e1','e2']);assert.equal(g[0].occurrences,2);
 assert.ok(g.every(x=>x.reviewRequired));
 assert.throws(()=>clusterFindings([{...f,tenantId:''}]));
});
