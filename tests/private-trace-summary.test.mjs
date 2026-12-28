import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync} from 'node:crypto';
import {execFileSync,spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import receipts from '../lib/evidence-receipt.cjs';
import {summarizeSignedTrace,exportSignedTraceSummary} from '../lib/private-trace-summary.mjs';

const script=fileURLToPath(new URL('../scripts/export-signed-trace-summary.mjs',import.meta.url));
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-trace-summary-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=generateKeyPairSync('ed25519'),other=generateKeyPairSync('ed25519');
 const bytes=execFileSync('python3',['-I','-c',`import io,sys,zipfile
with zipfile.ZipFile(sys.stdout.buffer,'w',zipfile.ZIP_DEFLATED) as z:
 z.writestr('0.trace','{"type":"before","params":"PRIVATE_CANARY"}\\n{"type":"PRIVATE_CANARY"}\\n')
 z.writestr('0.network','{"type":"resource-snapshot","cookies":"PRIVATE_CANARY"}\\n')
 z.writestr('resources/PRIVATE_CANARY','PRIVATE_CANARY')
`]);
 const expected={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
  caseId:'cart',engine:'chromium',viewport:{width:1280,height:720},findingId:'b'.repeat(64),
  kind:'trace',maskPolicy:'trace-counts-only-v1'};
 const signer={signerId:'recorder_a',privateKey:keys.privateKey};
 const receipt=receipts.sealEvidenceReceipt(bytes,expected,signer);
 const trust={tenantId:'tenant_a',expected,trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000};
 return {root,keys,other,bytes,expected,signer,receipt,trust};
}
test('signed trace summaries disclose only approved counts and bind original bytes',t=>{
 const {root,bytes,receipt,trust,expected,other}=fixture(t);
 const summary=summarizeSignedTrace(bytes,receipt,trust);
 assert.deepEqual(summary.counts,{before:1,other:1,'resource-snapshot':1});
 assert.deepEqual(summary.scope,expected.scope);
 assert.doesNotMatch(JSON.stringify(summary),/PRIVATE_CANARY|cookies|params|resources/);
 assert.throws(()=>summarizeSignedTrace(Buffer.concat([bytes,Buffer.from('x')]),receipt,trust),/BYTES_CHANGED/);
 assert.throws(()=>summarizeSignedTrace(bytes,receipt,{...trust,tenantId:'tenant_b'}),/TRUST_REQUIRED/);
 assert.throws(()=>summarizeSignedTrace(bytes,receipt,{...trust,expected:{...expected,caseId:'other'}}),/SCOPE_MISMATCH/);
 assert.throws(()=>summarizeSignedTrace(bytes,receipt,{...trust,now:Date.now()+120000}),/EXPIRED/);
 assert.throws(()=>summarizeSignedTrace(bytes,receipt,{...trust,trustedKeys:new Map([['recorder_a',other.publicKey]])}),/SIGNATURE_INVALID/);
 const file=path.join(root,'summary.json');
 exportSignedTraceSummary(file,bytes,receipt,trust,{root});
 const original=fs.readFileSync(file);
 assert.deepEqual(JSON.parse(original),summary);
 assert.equal(fs.statSync(file).mode&0o077,0);
 assert.throws(()=>exportSignedTraceSummary(file,bytes,receipt,trust,{root}));
 assert.deepEqual(fs.readFileSync(file),original);
});
test('signed malformed traces are rejected before creating output',t=>{
 const {root,expected,signer,trust}=fixture(t);
 const bytes=Buffer.from('504b0304000000000000','hex');
 const receipt=receipts.sealEvidenceReceipt(bytes,expected,signer);
 const out=path.join(root,'invalid.json');
 assert.throws(()=>exportSignedTraceSummary(out,bytes,receipt,trust,{root}),/TRACE_REVIEW_REQUIRED/);
 assert.equal(fs.existsSync(out),false);
 assert.throws(()=>receipts.sealEvidenceReceipt(bytes,{...expected,kind:'screenshot'},signer),/RECEIPT_INVALID/);
});
test('trace summary CLI requires a private independent trust policy and never prints trace data',t=>{
 const {root,keys,bytes,receipt,expected}=fixture(t);
 const policyDir=path.join(root,'trust');fs.mkdirSync(policyDir,{mode:0o700});
 const trace=path.join(root,'trace.zip'),sig=path.join(root,'receipt.json'),policy=path.join(policyDir,'policy.json'),out=path.join(root,'summary.json');
 fs.writeFileSync(trace,bytes,{mode:0o600});fs.writeFileSync(sig,JSON.stringify(receipt),{mode:0o600});
 fs.writeFileSync(policy,JSON.stringify({tenantId:'tenant_a',expected,maxAgeMs:60000,
  keys:[{signerId:'recorder_a',publicKey:keys.publicKey.export({type:'spki',format:'pem'}).toString()}]}),{mode:0o600});
 const run=()=>spawnSync(process.execPath,[script,'--trace',trace,'--receipt',sig,'--trust',policy,'--out',out],
  {encoding:'utf8',env:{...process.env,QA_PRIVATE_LEGACY_OUTPUT_ROOT:root}});
 const ok=run();assert.equal(ok.status,0,ok.stderr);assert.match(ok.stdout,/TRACE_SUMMARY_CREATED/);
 assert.doesNotMatch(ok.stdout+ok.stderr,/PRIVATE_CANARY/);
 const original=fs.readFileSync(out);
 const collision=run();assert.equal(collision.status,2);assert.deepEqual(fs.readFileSync(out),original);
 fs.unlinkSync(out);fs.chmodSync(policy,0o644);
 const unsafe=run();assert.equal(unsafe.status,2);assert.equal(fs.existsSync(out),false);
 assert.doesNotMatch(unsafe.stdout+unsafe.stderr,/PRIVATE_CANARY/);
});
