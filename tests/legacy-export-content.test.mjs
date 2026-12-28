import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync} from 'node:crypto';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {writePrivateExport,writePrivateBundle} from '../lib/legacy-private-output.mjs';
import receipts from '../lib/evidence-receipt.cjs';

function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-output-content-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 return root;
}
const bytes=value=>Buffer.from(JSON.stringify(value)+'\n');
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
const meta={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
 caseId:'cart',engine:'chromium',viewport:{width:800,height:600},findingId:'b'.repeat(64),
 kind:'screenshot',maskPolicy:'fixture-private-fields-v1'};

test('private serialized JSON rejects nested, encoded and non-string sensitive values',t=>{
 const root=fixture(t),options={root};
 const cases=[
  {headers:[{name:'Authorization',value:'CANARY'}]},
  {headers:[{name:'%53et-Cookie',value:['CANARY']}]},
  {nested:{'%2570assword':{raw:'CANARY'}}},
  {nested:{billingAddress:{street:'CANARY'}}},
  {other:{customerEmail:1234}},
  {unknown:'person%2540merchant.test'},
  {unknown:'https%253A%252F%252Fshop.invalid%252F%253Fkey%253DCANARY'},
  {unknown:'Bearer CANARY_123456'},
 ];
 for(const value of cases){
  assert.throws(()=>writePrivateExport(path.join(root,'report.json'),bytes(value),options),/PRIVACY_REVIEW_REQUIRED/);
  assert.deepEqual(fs.readdirSync(root),[]);
 }
 assert.equal(assertClientArtifactValues({optional:undefined,items:[undefined]}),true);
 assert.equal(assertClientArtifactValues({headers:[{name:'Authorization',value:'[REDACTED]'}],
  safe:{status:'PASS',count:3}}),true);
 writePrivateExport(path.join(root,'report.json'),bytes({status:'PASS',count:3}),options);
 assert.equal(fs.statSync(path.join(root,'report.json')).mode&0o077,0);
});

test('serialized JSON cannot hide duplicate keys or invalid encoding',t=>{
 const root=fixture(t),options={root};
 for(const text of ['{"a":1,"a":2}','{"nested":{"x":1,"\\u0078":2}}','{"x":',
  '{"value":"data:image/png;base64,AAAA"}']){
  assert.throws(()=>writePrivateExport(path.join(root,'report.json'),Buffer.from(text),options));
 }
 assert.throws(()=>writePrivateExport(path.join(root,'report.md'),Buffer.from([0xc3,0x28]),options),/ENCODING_INVALID/);
 assert.throws(()=>writePrivateExport(path.join(root,'report.txt'),Buffer.from('hello\0world'),options),/ENCODING_INVALID/);
 assert.deepEqual(fs.readdirSync(root),[]);
});

test('unreviewed formats and incomplete bundles fail before any file is created',t=>{
 const root=fixture(t),options={root};
 for(const name of ['report.png','report.pdf','report.html','report.JSON']){
  assert.throws(()=>writePrivateExport(path.join(root,name),png,options),/FORMAT_UNREVIEWED/);
 }
 assert.throws(()=>writePrivateBundle(root,{'ok.md':Buffer.from('safe'),'bad.json':bytes({password:'CANARY'})},options),/PRIVACY_REVIEW_REQUIRED/);
 assert.throws(()=>writePrivateBundle(root,{'capture.png':png},options),/EVIDENCE_REQUIRED/);
 assert.throws(()=>writePrivateBundle(root,{'capture.png.receipt.json':bytes({})},options),/EVIDENCE_REQUIRED/);
 assert.deepEqual(fs.readdirSync(root),[]);
});

test('a screenshot bundle requires a valid scoped signature and matching bytes',t=>{
 const root=fixture(t),keys=generateKeyPairSync('ed25519'),other=generateKeyPairSync('ed25519');
 const receipt=receipts.sealEvidenceReceipt(png,meta,{signerId:'recorder_a',privateKey:keys.privateKey});
 const evidence={expected:meta,trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000};
 const bundle={'capture.png':png,'capture.png.receipt.json':bytes(receipt)};
 for(const policy of [
  {...evidence,trustedKeys:new Map()},
  {...evidence,trustedKeys:new Map([['recorder_a',other.publicKey]])},
  {...evidence,expected:{...meta,scope:{...meta.scope,tenantId:'tenant_b'}}},
  {...evidence,now:Date.now()+120000},
 ]){
  assert.throws(()=>writePrivateBundle(root,bundle,{root,evidence:policy}));
  assert.deepEqual(fs.readdirSync(root),[]);
 }
 assert.throws(()=>writePrivateBundle(root,{...bundle,'capture.png':Buffer.concat([png,Buffer.from('x')])},{root,evidence}),/BYTES_CHANGED/);
 assert.deepEqual(fs.readdirSync(root),[]);
 writePrivateBundle(root,bundle,{root,evidence});
 assert.deepEqual(fs.readFileSync(path.join(root,'capture.png')),png);
 assert.equal(fs.statSync(path.join(root,'capture.png')).mode&0o077,0);
});

test('structured values reject cycles, unsupported objects and excessive depth',()=>{
 const cycle={};cycle.self=cycle;
 for(const value of [cycle,new Date(),{value:NaN}, {value:()=>1}]){
  assert.throws(()=>assertClientArtifactValues(value),/PRIVACY_REVIEW_REQUIRED/);
 }
 let deep='safe';for(let i=0;i<34;i++)deep={nested:deep};
 assert.throws(()=>assertClientArtifactValues(deep),/STRUCTURE_LIMIT/);
});
