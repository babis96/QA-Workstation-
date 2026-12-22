const test=require('node:test');
const assert=require('node:assert/strict');
const {prepareFixtureEvidence}=require('../lib/qbe-fixture-evidence.cjs');
test('fixture evidence hides raw paths and groups duplicate findings',()=>{
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 const f={rule:'broken-link',target:'/private-fixture-token'};
 const result=prepareFixtureEvidence([f,f],scope,new Date('2026-01-01T00:00:00Z'));
 assert.equal(result.clusters.length,1);
 assert.equal(result.clusters[0].occurrences,2);
 assert.equal(result.evidence[0].expiresAt,'2026-01-08T00:00:00.000Z');
 assert.ok(!JSON.stringify(result).includes(f.target));
 assert.throws(()=>prepareFixtureEvidence([f],{...scope,tenantId:''}));
});
