import test from 'node:test';
import assert from 'node:assert/strict';
import triage from '../lib/assisted-triage.cjs';
import health from '../lib/health.cjs';
import security from '../lib/security-headers.cjs';
import stability from '../lib/stability.cjs';
test('triage deduplicates and requires approval and redaction',()=>{
 const rows=[{fingerprint:'a',title:'fixture'},{fingerprint:'a',title:'fixture'}];
 const blocked=triage.proposeTriage(rows,{allowExternalAi:true});
 assert.equal(blocked.externalModelEligible,false);assert.equal(blocked.proposals[0].count,2);assert.equal(blocked.proposals[0].applied,false);
 assert.equal(triage.proposeTriage(rows,{approvedIds:['a']}).proposals[0].applied,true);
 assert.equal(triage.measureSuggestionErrorRate([{accepted:true},{accepted:false}]).errorRate,0.5);
});
test('health gate rejects regression despite acceptable candidate',()=>{
 const base={knownDefectsTotal:100,knownDefectsDetected:100,cleanRuns:100,falsePositives:0};
 assert.equal(health.compareUpgrade(base,base).blockRelease,false);
 assert.equal(health.compareUpgrade(base,{...base,knownDefectsDetected:97}).blockRelease,true);
 assert.equal(health.evaluateHealth({...base,falsePositives:6}).healthy,false);
});
test('security headers normalize case and distinguish HTTPS warning',()=>{
 const h={'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'};
 assert.equal(security.evaluateSecurityHeaders(h).ok,true);
 assert.ok(security.evaluateSecurityHeaders(h,{isHttps:true}).warnings.includes('missing_hsts'));
 assert.deepEqual(security.evaluateSecurityHeaders({}).missing,['x-content-type-options','x-frame-options']);
});
test('stability quarantine never hides reproducible failure',()=>{
 const q=[{key:'a',expires:'2099-01-01'}],run=s=>new Map([['a',s]]);
 assert.equal(stability.classify([run('failed'),run('failed')],{quarantine:q}).counts.confirmed,1);
 assert.equal(stability.classify([run('failed'),run('passed')],{quarantine:q}).counts.quarantined,1);
 assert.equal(stability.classify([run('failed')]).counts.unconfirmed,1);
 assert.equal(stability.classify([run('passed')]).counts['stable-pass'],1);
});
