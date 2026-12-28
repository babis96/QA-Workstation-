import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const cli=fileURLToPath(new URL('../scripts/verify-signed-fixture-package.mjs',import.meta.url));

test('signed package verifier admits only private unlinked trust registries',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-signed-trust-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'trust.json'),alias=path.join(root,'alias.json');
 const {publicKey}=generateKeyPairSync('ed25519');
 const registry={version:1,tenantId:'tenant_a',signers:{
  recorder_a:publicKey.export({type:'spki',format:'pem'}).toString()}};
 fs.writeFileSync(file,JSON.stringify(registry),{mode:0o600});
 const run=trust=>spawnSync(process.execPath,[cli,'--package',path.join(root,'missing-package'),
  '--scope','tenant_a/order_a/run_a','--digest','a'.repeat(64),'--trust',trust,'--max-age-ms','60000'],
  {encoding:'utf8',timeout:15000});
 const valid=run(file);
 assert.equal(valid.status,2);
 assert.match(valid.stderr,/REVIEW_REQUIRED/); // Trust loaded; the package does not exist.
 const rejected=trust=>{
  const result=run(trust);
  assert.equal(result.status,2);
  assert.match(result.stderr,/SIGNED_TRUST_FILE_INVALID/);
 };
 fs.chmodSync(file,0o644);rejected(file);fs.chmodSync(file,0o600);
 fs.linkSync(file,alias);rejected(file);fs.unlinkSync(alias);
 fs.symlinkSync(file,alias);rejected(alias);fs.unlinkSync(alias);
 fs.chmodSync(root,0o755);rejected(file);fs.chmodSync(root,0o700);
});
