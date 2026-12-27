import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash,generateKeyPairSync,sign} from 'node:crypto';
import {planEcja} from '../lib/ecja-plan.mjs';
import {DEFAULT_VIEWPORT} from '../lib/fixture-viewports.mjs';
import {ecjaReviewSigningBytes} from '../lib/ecja-review-evidence.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
test('non-applicability requires signed scoped review and actual source bytes',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-na-')),file=path.join(dir,'trust.json'),old=process.env.ECJA_REVIEW_TRUST_PATH;
 t.after(()=>{fs.rmSync(dir,{recursive:true,force:true});if(old===undefined)delete process.env.ECJA_REVIEW_TRUST_PATH;else process.env.ECJA_REVIEW_TRUST_PATH=old;});
 const {publicKey,privateKey}=generateKeyPairSync('ed25519');
 fs.writeFileSync(file,JSON.stringify({reviewers:[{id:'reviewer',role:'qa-reviewer',tenantId:'tenant_a',
  publicKey:publicKey.export({type:'spki',format:'pem'})}]}),{mode:0o600});
 process.env.ECJA_REVIEW_TRUST_PATH=file;
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision='a'.repeat(64),project='chromium';
 const source=Buffer.from('Controlled catalog has no variants for this fixture.');
 const record={caseId:'ECJA-T017',scope,scopeRevision,project,viewport:DEFAULT_VIEWPORT,reasonCode:'NO_VARIANTS',
  explanation:'The approved fixture catalog has no variants.',sourceSha256:sha(source)};
 const now=Date.now(),payload={caseId:record.caseId,scope,scopeRevision,project,
  evidenceSha256:sha(ecjaReviewSigningBytes(record)),reviewerId:'reviewer',decision:'approved',issuedAt:now-1,expiresAt:now+60000};
 const review={payload,signature:sign(null,ecjaReviewSigningBytes(payload),privateKey).toString('base64')};
 const evidence={record,source,review},observation={adapter:'Shopify',capabilities:[],selectors:{}};
 const plan=planEcja(observation,project,{scope,scopeRevision,applicability:[evidence]});
 assert.equal(plan.coverage.counts['not-applicable'],1);
 assert.equal(plan.coverage.counts.passed,0);
 assert.equal(plan.cases.find(c=>c.id===record.caseId).reason,'NO_VARIANTS');
 assert.throws(()=>planEcja(observation,project,{scope,scopeRevision,applicability:[{...evidence,source:Buffer.from('changed')}]}),/APPLICABILITY_INVALID/);
 assert.throws(()=>planEcja(observation,project,{scope,scopeRevision,applicability:[evidence,evidence]}),/APPLICABILITY_UNEXPECTED/);
 assert.throws(()=>planEcja(observation,'firefox',{scope,scopeRevision,applicability:[evidence]}),/APPLICABILITY_INVALID/);
});
