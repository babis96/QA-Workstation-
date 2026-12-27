import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync,sign} from 'node:crypto';
import {verifyEcjaReview,ecjaReviewSigningBytes} from '../lib/ecja-review-evidence.mjs';
import {catalog,planEcja} from '../lib/ecja-plan.mjs';
import {reviewEcjaExecution} from '../lib/ecja-execution-plan.mjs';
test('execution modes distinguish sandbox, local and automated cases and require all seven reviews',()=>{
 const rows=reviewEcjaExecution(catalog);
 assert.equal(rows.length,121);
 assert.equal(rows.filter(r=>r.manualReviewRequired&&r.executionModes.includes('manual-review')).length,7);
 assert.deepEqual([...new Set(rows.map(r=>r.executionMode))].sort(),['automated','local','sandbox']);
 assert.equal(rows.find(r=>r.id==='ECJA-T024').executionMode,'sandbox');
 assert.equal(rows.find(r=>r.id==='ECJA-T013').executionMode,'automated');
 assert.throws(()=>planEcja({adapter:'Shopify',capabilities:[],selectors:{}},'chromium',{reviews:[{payload:{caseId:'ECJA-T012'}}]}),/REVIEW_UNEXPECTED/);
});
test('human review requires trusted role and signature bound to evidence, scope and expiry',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ecja-review-')),file=path.join(dir,'trust.json');
 const previous=process.env.ECJA_REVIEW_TRUST_PATH;
 t.after(()=>{fs.rmSync(dir,{recursive:true,force:true});if(previous===undefined)delete process.env.ECJA_REVIEW_TRUST_PATH;else process.env.ECJA_REVIEW_TRUST_PATH=previous;});
 const {publicKey,privateKey}=generateKeyPairSync('ed25519');
 const publicPem=publicKey.export({type:'spki',format:'pem'});
 fs.writeFileSync(file,JSON.stringify({reviewers:[{id:'reviewer_1',role:'qa-reviewer',tenantId:'tenant_a',publicKey:publicPem}]}),{mode:0o600});
 process.env.ECJA_REVIEW_TRUST_PATH=file;
 const expected={caseId:'ECJA-T012',project:'chromium',scopeRevision:'a'.repeat(64),evidenceSha256:'b'.repeat(64),
  scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'}};
 const now=Date.now(),payload={...expected,reviewerId:'reviewer_1',decision:'approved',issuedAt:now-1,expiresAt:now+60000};
 const signed=p=>({payload:p,signature:sign(null,ecjaReviewSigningBytes(p),privateKey).toString('base64')});
 const evidence=signed(payload);
 assert.equal(verifyEcjaReview(evidence,expected,{now}),'approved');
 assert.throws(()=>verifyEcjaReview(evidence,{...expected,evidenceSha256:'c'.repeat(64)},{now}),/SCOPE_INVALID/);
 assert.throws(()=>verifyEcjaReview(evidence,expected,{now:now+60000}),/SCOPE_INVALID/);
 assert.throws(()=>verifyEcjaReview({...evidence,payload:{...payload,decision:'rejected'}},expected,{now}),/SIGNATURE_INVALID/);
 assert.throws(()=>verifyEcjaReview(signed({...payload,reviewerId:'unknown'}),expected,{now}),/UNTRUSTED/);
});
