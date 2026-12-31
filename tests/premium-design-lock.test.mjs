import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {assertPremiumDesignLock} from '../dashboard/premium-design-lock.mjs';

const dashboard=fileURLToPath(new URL('../dashboard/',import.meta.url));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
// Independent pin. Changing the renderer and regenerating the manifest alone cannot rebaseline the design.
const approvedManifest='80e0cf98d34537a1227294981c0405b9f264479914bd64bae765692461949ae1';
test('approved Canva V4 design lock is pinned and detects tampering',t=>{
 assert.equal(assertPremiumDesignLock(),true);
 const manifest=fs.readFileSync(path.join(dashboard,'premium-design-lock.json'));
 assert.equal(sha(manifest),approvedManifest);
 const spec=JSON.parse(manifest);
 assert.equal(spec.referencePdfSha256,'e13bf6b1456a74122585f22e6fe1ac3856284888843727430a01f2fbbb740746');
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'premium-lock-'));
 t.after(()=>fs.rmSync(temp,{recursive:true,force:true}));
 for(const file of ['premium-design-lock.json',...Object.keys(spec.files)]){
  const dest=path.join(temp,file);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.copyFileSync(path.join(dashboard,file),dest);
 }
 assert.equal(assertPremiumDesignLock(temp),true);
 fs.appendFileSync(path.join(temp,'premium-report.css'),'\n/* tamper */');
 assert.throws(()=>assertPremiumDesignLock(temp),/PREMIUM_DESIGN_LOCK_MISMATCH/);
 fs.copyFileSync(path.join(dashboard,'premium-report.css'),path.join(temp,'premium-report.css'));
 fs.appendFileSync(path.join(temp,'premium-design-lock.json'),' ');
 assert.throws(()=>assertPremiumDesignLock(temp),/PREMIUM_DESIGN_LOCK_MANIFEST_MISMATCH/);
});
