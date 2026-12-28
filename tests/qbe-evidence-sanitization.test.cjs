const test=require('node:test');
const assert=require('node:assert/strict');
const {prepareFixtureEvidence}=require('../lib/qbe-fixture-evidence.cjs');
test('evidence uses strict scope and finding allowlist',()=>{
 const result=prepareFixtureEvidence([{rule:'broken-link',target:'/private?token=secret',raw:'secret'}],{tenantId:'tenant',orderId:'order',runId:'run',secret:'secret'});
 assert.deepEqual(Object.keys(result.evidence[0]).sort(),['tenantId','orderId','runId','rule','target','expiresAt','evidenceId'].sort());
 assert.ok(!JSON.stringify(result).includes('secret'));
 assert.match(result.evidence[0].target,/^path-sha256:[a-f0-9]{64}$/);
});
