import test from 'node:test';
import assert from 'node:assert/strict';
import {EXPECTED_SUITES,EXTENDED_SUITES,nativeEvidenceComplete} from '../lib/aster-workstation-config.cjs';
const target={caseId:'12345678-1234-1234-1234-123456789abc'};
function fixture(suites=EXPECTED_SUITES){
  return {globalErrors:0,cases:{[target.caseId]:Object.fromEntries(
    Object.entries(suites).map(([name,n])=>[name,{passed:n,failed:0,skipped:0,timedOut:0,interrupted:0,checks:Array.from({length:n},()=>({status:'passed'}))}])
  )}};
}
test('native evidence requires every pinned suite and case, with no skips or timeouts',()=>{
  const r=fixture();assert.equal(nativeEvidenceComplete(r,[target]),true);
  r.cases[target.caseId].smoke.passed--;r.cases[target.caseId].smoke.failed++;
  assert.equal(nativeEvidenceComplete(r,[target]),true); // a finding is still executed evidence
  r.cases[target.caseId].smoke.skipped++;assert.equal(nativeEvidenceComplete(r,[target]),false);
  const missing=fixture();delete missing.cases[target.caseId].api;
  assert.equal(nativeEvidenceComplete(missing,[target]),false);
  const short=fixture();short.cases[target.caseId].pricing.checks.pop();
  assert.equal(nativeEvidenceComplete(short,[target]),false);
  const err=fixture();err.globalErrors=1;assert.equal(nativeEvidenceComplete(err,[target]),false);
});
test('extended evidence requires all additional suites, including login',()=>{
  const r=fixture(EXTENDED_SUITES);
  assert.equal(nativeEvidenceComplete(r,[target],true),true);
  assert.equal(nativeEvidenceComplete(r,[target]),false);
  r.cases[target.caseId].login.passed--;r.cases[target.caseId].login.skipped++;
  assert.equal(nativeEvidenceComplete(r,[target],true),false);
  assert.equal(nativeEvidenceComplete(fixture(),[target],true),false);
});
