import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {sealFixtureCapture,verifyFixtureCapture,verifySignedFixtureCapture} from '../lib/scoped-evidence.mjs';

const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
const expected={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
 caseId:'cart',engine:'chromium',viewport:{width:1280,height:720},findingId:'b'.repeat(64),
 maskPolicy:'fixture-private-fields-v1'};
test('signed capture verifies independently and rejects changed bytes, scope, signer and time',()=>{
 const keys=generateKeyPairSync('ed25519'),other=generateKeyPairSync('ed25519');
 const signer={signerId:'recorder_a',privateKey:keys.privateKey};
 const trust={tenantId:'tenant_a',trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000};
 const capture=sealFixtureCapture({...expected,bytes:png},signer);
 assert.deepEqual(verifyFixtureCapture(capture,expected,{requireSigned:true,trust}),capture.record);
 assert.deepEqual(verifySignedFixtureCapture(png,capture.signedReceipt,capture.record,trust),capture.record);
 assert.throws(()=>verifyFixtureCapture(capture,expected,{requireSigned:true}),/TRUST_REQUIRED/);
 assert.throws(()=>verifySignedFixtureCapture(Buffer.concat([png,Buffer.from('x')]),capture.signedReceipt,capture.record,trust),/BYTES_CHANGED/);
 assert.throws(()=>verifySignedFixtureCapture(png,capture.signedReceipt,capture.record,{...trust,tenantId:'other'}),/TRUST_REQUIRED/);
 assert.throws(()=>verifySignedFixtureCapture(png,capture.signedReceipt,capture.record,{...trust,trustedKeys:new Map([['recorder_a',other.publicKey]])}),/SIGNATURE_INVALID/);
 assert.throws(()=>verifySignedFixtureCapture(png,capture.signedReceipt,capture.record,{...trust,now:Date.now()+120000}),/EXPIRED/);
 assert.throws(()=>verifySignedFixtureCapture(png,capture.signedReceipt,{...capture.record,caseId:'other'},trust),/SCOPE_MISMATCH/);
 const unsigned=sealFixtureCapture({...expected,bytes:png});
 assert.throws(()=>verifyFixtureCapture(unsigned,expected,{requireSigned:true,trust}),/INVALID/);
 const moduleUrl=new URL('../lib/scoped-evidence.mjs',import.meta.url).href;
 const code='import {verifySignedFixtureCapture} from '+JSON.stringify(moduleUrl)+';'+
  'import {createPublicKey} from "node:crypto";const x=JSON.parse(process.argv[1]);'+
  'const trust={tenantId:"tenant_a",maxAgeMs:60000,trustedKeys:new Map([["recorder_a",createPublicKey(x.publicKey)]])};'+
  'const result=verifySignedFixtureCapture(Buffer.from(x.png,"base64"),x.receipt,x.expected,trust);console.log(result.sha256);';
 const payload={png:png.toString('base64'),receipt:capture.signedReceipt,expected:capture.record,
  publicKey:keys.publicKey.export({type:'spki',format:'pem'}).toString()};
 const output=execFileSync(process.execPath,['--input-type=module','-e',code,JSON.stringify(payload)],{encoding:'utf8'});
 assert.equal(output.trim(),capture.record.sha256);
});
