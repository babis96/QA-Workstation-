import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {deflateSync} from 'node:zlib';
import {createHash,generateKeyPairSync,sign} from 'node:crypto';
import receipts from '../lib/evidence-receipt.cjs';
import {inspectEvidencePng,normalizeCapturedPng} from '../lib/evidence-png.mjs';
import {sealFixtureCapture} from '../lib/scoped-evidence.mjs';
import {writePrivateBundle} from '../lib/legacy-private-output.mjs';

const expected={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
 caseId:'cart',engine:'chromium',viewport:{width:1280,height:720},findingId:'b'.repeat(64),
 kind:'screenshot',maskPolicy:'fixture-private-fields-v1'};
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
function chunk(type,data){
 const body=Buffer.concat([Buffer.from(type),data]);let crc=0xffffffff;
 for(const byte of body){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
 const out=Buffer.alloc(data.length+12);
 out.writeUInt32BE(data.length);body.copy(out,4);out.writeUInt32BE((crc^0xffffffff)>>>0,data.length+8);
 return out;
}
function png({extra,filter=0,trailing=false}={}){
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(1);ihdr.writeUInt32BE(1,4);ihdr[8]=8;ihdr[9]=6;
 const compressed=deflateSync(Buffer.from([filter,20,30,40,255]));
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',ihdr),
  ...(extra?[chunk(extra,Buffer.from('private CANARY'))]:[]),
  chunk('IDAT',trailing?Buffer.concat([compressed,Buffer.from('hidden')]):compressed),chunk('IEND',Buffer.alloc(0))]);
}
function setup(){
 const keys=generateKeyPairSync('ed25519'),signer={signerId:'recorder_a',privateKey:keys.privateKey};
 const trust={expected,trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000};
 return {keys,signer,trust};
}
function unsafeImages(){
 const crc=png();crc[30]^=1;
 return [Buffer.from('89504e470d0a1a0a010203','hex'),crc,png({extra:'tEXt'}),png({extra:'eXIf'}),
  png({filter:5}),png({trailing:true}),Buffer.concat([png(),Buffer.from('CANARY')])];
}
test('signed screenshots accept structurally valid pixels and reject unsafe data at sealing',()=>{
 const {signer,trust}=setup(),good=png();
 assert.deepEqual(inspectEvidencePng(good),{width:1,height:1});
 const receipt=receipts.sealEvidenceReceipt(good,expected,signer);
 assert.equal(receipts.verifyEvidenceReceipt(good,receipt,trust).sha256,sha(good));
 for(const bad of unsafeImages()){
  assert.throws(()=>receipts.sealEvidenceReceipt(bad,expected,signer),/RECEIPT_INVALID/);
  assert.throws(()=>sealFixtureCapture({...expected,bytes:bad}),/INVALID_CAPTURE_BYTES/);
 }
});
test('a trusted signature cannot publish malformed or metadata-bearing PNG evidence',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-png-receipt-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const {keys,signer,trust}=setup(),good=receipts.sealEvidenceReceipt(png(),expected,signer);
 for(const bad of unsafeImages()){
  const record={...good.record,sha256:sha(bad),size:bad.length};
  const receipt={record,signature:sign(null,Buffer.from(JSON.stringify(record)),keys.privateKey).toString('base64')};
  assert.throws(()=>receipts.verifyEvidenceReceipt(bad,receipt,trust),/RECEIPT_INVALID/);
  assert.throws(()=>writePrivateBundle(root,{'capture.png':bad,'capture.png.receipt.json':Buffer.from(JSON.stringify(receipt))},
   {root,evidence:trust}),/RECEIPT_INVALID/);
  assert.deepEqual(fs.readdirSync(root),[]);
 }
});

test('capture normalization removes ancillary metadata and rejects corrupt chunks',()=>{
 const raw=png({extra:'tEXt'}),normalized=normalizeCapturedPng(raw);
 assert.deepEqual(normalized,png());
 assert.deepEqual(inspectEvidencePng(normalized),{width:1,height:1});
 assert.throws(()=>inspectEvidencePng(raw),/INVALID_PNG/);
 const corrupt=Buffer.from(raw);corrupt[45]^=1;
 assert.throws(()=>normalizeCapturedPng(corrupt),/INVALID_PNG/);
 assert.throws(()=>normalizeCapturedPng(Buffer.concat([raw,Buffer.from('x')])),/INVALID_PNG/);
});
