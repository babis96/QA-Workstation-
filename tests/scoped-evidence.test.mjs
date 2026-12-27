import test from 'node:test';
import assert from 'node:assert/strict';
import {sealFixtureCapture,verifyFixtureCapture} from '../lib/scoped-evidence.mjs';
const expected={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
 caseId:'cart',engine:'chromium',viewport:{width:1280,height:720},findingId:'b'.repeat(64),maskPolicy:'fixture-private-fields-v1'};
const bytes=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
test('captures bind scope, revision, case, browser, viewport, finding and bytes',()=>{
 const capture=sealFixtureCapture({...expected,bytes});
 assert.equal(verifyFixtureCapture(capture,expected).size,bytes.length);
 for(const key of ['scopeRevision','caseId','engine','findingId']){
  assert.throws(()=>verifyFixtureCapture(capture,{...expected,[key]:'other'}),/SCOPE_MISMATCH/);
 }
 assert.throws(()=>verifyFixtureCapture(capture,{...expected,scope:{...expected.scope,tenantId:'other'}}),/SCOPE_MISMATCH/);
 assert.throws(()=>verifyFixtureCapture(capture,{...expected,viewport:{width:390,height:844}}),/SCOPE_MISMATCH/);
});
test('tampering with bytes, metadata or signature is rejected',()=>{
 const capture=sealFixtureCapture({...expected,bytes});
 assert.throws(()=>verifyFixtureCapture({...capture,bytes:Buffer.concat([bytes,Buffer.from('x')])},expected),/INTEGRITY/);
 assert.throws(()=>verifyFixtureCapture({...capture,record:{...capture.record,caseId:'other'}},expected),/INTEGRITY/);
 assert.throws(()=>verifyFixtureCapture({...capture,signature:'0'.repeat(64)},expected),/INTEGRITY/);
 assert.throws(()=>sealFixtureCapture({...expected,bytes:Buffer.from('not png')}),/INVALID_CAPTURE_BYTES/);
});
