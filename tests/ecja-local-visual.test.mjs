import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync,sign} from 'node:crypto';
import {prepareLocalVisualCandidate,runLocalVisualCoverage,probeVisualShift} from '../lib/ecja-local-visual-runner.mjs';
import {ecjaReviewSigningBytes} from '../lib/ecja-review-evidence.mjs';
test('visual comparison requires an independently signed exact baseline', {timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-visual-review-'));
 fs.chmodSync(dir,0o700);
 const oldDir=process.env.ECJA_VISUAL_BASELINE_DIRECTORY,oldTrust=process.env.ECJA_REVIEW_TRUST_PATH;
 t.after(()=>{
  if(oldDir===undefined)delete process.env.ECJA_VISUAL_BASELINE_DIRECTORY;else process.env.ECJA_VISUAL_BASELINE_DIRECTORY=oldDir;
  if(oldTrust===undefined)delete process.env.ECJA_REVIEW_TRUST_PATH;else process.env.ECJA_REVIEW_TRUST_PATH=oldTrust;
  fs.rmSync(dir,{recursive:true,force:true});
 });
 process.env.ECJA_VISUAL_BASELINE_DIRECTORY=dir;
 delete process.env.ECJA_REVIEW_TRUST_PATH;
 assert.equal((await runLocalVisualCoverage({engines:['chromium']})).rows[0].projects[0].status,'blocked');
 const prepared=await prepareLocalVisualCandidate('chromium',dir);
 assert.equal(prepared.status,'REVIEW_REQUIRED');
 await assert.rejects(prepareLocalVisualCandidate('chromium',dir),/VISUAL_CANDIDATE_EXISTS/);
 const {publicKey,privateKey}=generateKeyPairSync('ed25519'),trust=path.join(dir,'trust.json');
 fs.writeFileSync(trust,JSON.stringify({reviewers:[{id:'reviewer',role:'qa-reviewer',tenantId:'visual_lab',
  publicKey:publicKey.export({type:'spki',format:'pem'})}]}),{mode:0o600});
 process.env.ECJA_REVIEW_TRUST_PATH=trust;
 const now=Date.now(),payload={...prepared.request,reviewerId:'reviewer',decision:'approved',issuedAt:now-1000,expiresAt:now+60000};
 const review={payload,signature:sign(null,ecjaReviewSigningBytes(payload),privateKey).toString('base64')};
 const file=path.join(dir,'chromium.review.json');
 fs.writeFileSync(file,JSON.stringify(review),{mode:0o600});
 const valid=await runLocalVisualCoverage({engines:['chromium']});
 assert.equal(valid.rows[0].projects[0].status,'observed',JSON.stringify(valid.rows[0].projects[0]));
 assert.ok(valid.rows[0].projects[0].evidence.diffPct<=0.5);
 fs.writeFileSync(file,JSON.stringify({...review,payload:{...payload,decision:'rejected'}}),{mode:0o600});
 assert.equal((await runLocalVisualCoverage({engines:['chromium']})).rows[0].projects[0].status,'blocked');
 assert.ok(await probeVisualShift()>0);
});
