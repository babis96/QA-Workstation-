import test from 'node:test';
import assert from 'node:assert/strict';
import {environmentBoundary,evaluateEnvironmentBoundary} from '../lib/qa-environment-boundary.mjs';
import {requireFixtureEnvironment,createFixtureResourceAdmission} from '../lib/fixture-resource-grants.mjs';

test('environment_boundary keeps runner and approval namespaces distinct',()=>{
 const rules=['local-fixture','staging','production'].map(environmentBoundary);
 assert.deepEqual(rules.map(r=>r.runner),['fixture','staging','production']);
 assert.equal(new Set(rules.map(r=>r.approval)).size,3);
 assert.deepEqual(rules.map(r=>r.enabled),[true,false,false]);
 assert.ok(rules.every(r=>r.version===1&&Object.isFrozen(r)));
 assert.equal(environmentBoundary('unknown'),null);
 assert.equal(environmentBoundary('constructor'),null);
});
test('environment matrix denies external and cross-runner execution by default',()=>{
 for(const environment of ['local-fixture','staging','production','unknown']){
  for(const runner of ['fixture','staging','production','unknown']){
   const decision=evaluateEnvironmentBoundary({environment,runner,target:'http://127.0.0.1:1234/'});
   assert.equal(decision.allowed,environment==='local-fixture'&&runner==='fixture',environment+' '+runner);
  }
 }
 for(const environment of ['staging','production']){
  assert.equal(evaluateEnvironmentBoundary({environment,runner:environment,target:'https://shop.example/'}).allowed,false);
  assert.throws(()=>requireFixtureEnvironment({environment},'https://shop.example/'),/ENVIRONMENT/);
 }
 assert.throws(()=>requireFixtureEnvironment({},'http://127.0.0.1:1234/'),/ENVIRONMENT/);
});
test('fixture admission accepts numeric loopback only',()=>{
 for(const target of ['http://127.0.0.1:1234/','http://[::1]:1234/'])
  assert.doesNotThrow(()=>requireFixtureEnvironment({environment:'local-fixture'},target));
 for(const target of ['http://localhost:1234/','https://shop.example/','http://127.0.0.1.evil.example/',
  'http://user@127.0.0.1/','file:///tmp/test','not a URL'])
  assert.throws(()=>requireFixtureEnvironment({environment:'local-fixture'},target),/EXTERNAL_EXECUTION_BLOCKED/);
});

test('staging and production cannot obtain fixture request admission',()=>{
 let claims=0;
 const store={claimFixtureResource(){claims++;return true;},isExecutionStopped(){return false;}};
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const options={purpose:'execution',scope,store,digest:'a'.repeat(64)};
 for(const environment of ['staging','production','unknown']){
  assert.throws(()=>createFixtureResourceAdmission({environment},'http://127.0.0.1:1234/',options),/ENVIRONMENT/);
 }
 assert.throws(()=>createFixtureResourceAdmission({environment:'local-fixture'},'https://shop.example/',options),/EXTERNAL_EXECUTION_BLOCKED/);
 assert.equal(claims,0);
});
