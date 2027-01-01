import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateLocalReadiness } from '../../lib/universal-qa/local-readiness.mjs';
import { rehearsalSchema,scenarios,scenarioChecks,scenarioIds,requiredChecks,runtimeFingerprint } from '../../lib/universal-qa/rehearsal-contract.mjs';

const sourceDigest=runtimeFingerprint();
function receipt(mode='full'){
  return {schema:rehearsalSchema,mode,sourceDigest,scope:'synthetic-local-only',status:'PASS',problem:null,
    results:scenarioIds(mode).map(id=>({id,expected:scenarios[id],actual:scenarios[id],
      checks:scenarioChecks[id],clean:true,reportDigest:'a'.repeat(64)})),
    checks:Object.fromEntries(requiredChecks.map(k=>[k,true]))};
}
const pkg={schema:'uqa-offline-package-verification/1',status:'PASS',
  archiveSha256:'b'.repeat(64),runtimeDigest:sourceDigest};

test('local readiness is bounded by scope, source and package evidence',()=>{
  const full=receipt();
  assert.equal(evaluateLocalReadiness(full).status,'READY');
  assert.equal(evaluateLocalReadiness(full,{scope:'toolkit',packageReceipt:pkg}).status,'READY');
  assert.equal(evaluateLocalReadiness(receipt('core'),{scope:'core'}).status,'READY');
  assert.equal(evaluateLocalReadiness(receipt('core'),{scope:'full'}).status,'BLOCKED');
  assert.equal(evaluateLocalReadiness(full,{scope:'toolkit'}).status,'BLOCKED');
  assert.equal(evaluateLocalReadiness(full,{scope:'toolkit',packageReceipt:{...pkg,runtimeDigest:'c'.repeat(64)}}).status,'BLOCKED');
  assert.equal(evaluateLocalReadiness(full,{sourceDigest:'d'.repeat(64)}).status,'BLOCKED');
  const r=evaluateLocalReadiness(full);
  assert.equal(r.customerAuthorization,'not_assessed');
  assert.equal(r.independentCertification,'not_performed');
  assert.throws(()=>evaluateLocalReadiness(full,{scope:'production'}),/READINESS_SCOPE/);
});

test('missing, duplicated, changed, or incomplete observations fail closed',()=>{
  for(const mutate of [
    r=>r.results.pop(),r=>r.results[0]=r.results[1],r=>r.results[0].actual='FAIL',
    r=>r.results[0].checks=0,r=>r.results[0].reportDigest='bad',r=>r.results[0].clean=false,
    r=>r.checks.revocation=false,r=>r.status='BLOCKED',r=>r.problem='error',r=>r.scope='customer'
  ]){
    const r=receipt();mutate(r);
    assert.equal(evaluateLocalReadiness(r).status,'BLOCKED');
  }
  assert.equal(evaluateLocalReadiness(null).status,'BLOCKED');
});
