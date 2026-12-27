import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {preparePrivateFixtureExport,publishPrivateFixtureExport,exportPrivateFixturePackage} from '../lib/private-fixture-export.mjs';
import {fixturePdf} from './helpers/fixture-pdf.mjs';

function directory(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-fixture-export-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 return root;
}
test('fixture exports require an owned private root before work starts',t=>{
 const root=directory(t),other=directory(t),env={QA_PRIVATE_LEGACY_OUTPUT_ROOT:root};
 assert.equal(preparePrivateFixtureExport(undefined,['report.pdf'],env),null);
 assert.throws(()=>preparePrivateFixtureExport(other,['report.pdf'],env),/ROOT_MISMATCH/);
 assert.throws(()=>preparePrivateFixtureExport(root,['../report.pdf'],env),/NAME_INVALID/);
 fs.symlinkSync(root,path.join(other,'alias'));
 assert.throws(()=>preparePrivateFixtureExport(path.join(other,'alias'),['report.pdf'],env),/SYMLINK/);
 assert.throws(()=>publishPrivateFixtureExport({},{}),/PLAN_INVALID/);
 const child=spawnSync(process.execPath,['scripts/shop-proof.mjs','--out-dir',other],{
  env:{...process.env,...env},encoding:'utf8',timeout:10000});
 assert.notEqual(child.status,0);assert.match(child.stderr,/ROOT_MISMATCH/);
 assert.doesNotMatch(child.stdout,/checkout OK/);
});
test('fixture exports preserve collisions and reject private PDF content',t=>{
 const root=directory(t),env={QA_PRIVATE_LEGACY_OUTPUT_ROOT:root};
 const plan=preparePrivateFixtureExport(root,['report.pdf'],env),file=path.join(root,'report.pdf');
 fs.writeFileSync(file,'existing',{mode:0o600});
 assert.throws(()=>publishPrivateFixtureExport(plan,{'report.pdf':fixturePdf('Safe report')}),/EXISTS/);
 assert.equal(fs.readFileSync(file,'utf8'),'existing');
 fs.unlinkSync(file);
 assert.throws(()=>publishPrivateFixtureExport(plan,{'report.pdf':fixturePdf('password=CANARY_SECRET_VALUE')}),/PRIVACY/);
 assert.equal(fs.existsSync(file),false);
 publishPrivateFixtureExport(plan,{'report.pdf':fixturePdf('Safe report')});
 assert.equal(fs.statSync(file).mode&0o077,0);
 assert.throws(()=>publishPrivateFixtureExport(plan,{'report.pdf':fixturePdf('Safe report')}),/PLAN_INVALID/);
});
test('invalid visual artifacts leave no partial export',t=>{
 const root=directory(t),source=directory(t),env={QA_PRIVATE_LEGACY_OUTPUT_ROOT:root};
 fs.writeFileSync(path.join(source,'page-1.png'),'not png',{mode:0o600});
 const plan=preparePrivateFixtureExport(root,['premium-el.pdf','el'],env);
 assert.throws(()=>publishPrivateFixtureExport(plan,{'premium-el.pdf':fixturePdf('Safe report')},{el:source}),/FILE_INVALID/);
 assert.deepEqual(fs.readdirSync(root),[]);
});
test('visual exports are private and cannot replace an existing language directory',t=>{
 const root=directory(t),source=directory(t),env={QA_PRIVATE_LEGACY_OUTPUT_ROOT:root};
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jf5sAAAAASUVORK5CYII=','base64');
 fs.writeFileSync(path.join(source,'page-1.png'),png,{mode:0o600});
 fs.writeFileSync(path.join(source,'visual-checks.json'),JSON.stringify({lang:'el',pages:1}),{mode:0o600});
 const plan=preparePrivateFixtureExport(root,['premium-el.pdf','el'],env);
 publishPrivateFixtureExport(plan,{'premium-el.pdf':fixturePdf('Safe report')},{el:source});
 const file=path.join(root,'el','page-1.png');
 assert.deepEqual(fs.readFileSync(file),png);
 assert.equal(fs.statSync(file).mode&0o077,0);
 assert.equal(fs.statSync(path.dirname(file)).mode&0o077,0);
 assert.throws(()=>preparePrivateFixtureExport(root,['premium-el.pdf','el'],env),/EXISTS/);
});
test('synthetic package export verifies scope and digests and preserves existing output',t=>{
 const root=directory(t),source=directory(t),env={QA_PRIVATE_LEGACY_OUTPUT_ROOT:root};
 const files={'index.html':Buffer.from('<html>Safe report</html>'),'report.pdf':fixturePdf('Safe report')};
 const hashes=Object.fromEntries(Object.entries(files).map(([name,bytes])=>[name,createHash('sha256').update(bytes).digest('hex')]));
 const receipt={version:1,scope:{tenantId:'fixture',orderId:'fixture-order',runId:'fixture-run'},files:hashes};
 for(const [name,bytes] of Object.entries(files))fs.writeFileSync(path.join(source,name),bytes,{mode:0o600});
 const manifest=path.join(source,'receipt.json');
 fs.writeFileSync(manifest,JSON.stringify(receipt),{mode:0o600});
 exportPrivateFixturePackage(source,root,'checkout',env);
 const output=path.join(root,'checkout');
 assert.equal(fs.statSync(output).mode&0o077,0);
 assert.deepEqual(fs.readFileSync(path.join(output,'report.pdf')),files['report.pdf']);
 assert.throws(()=>exportPrivateFixturePackage(source,root,'checkout',env),/EEXIST/);
 fs.writeFileSync(manifest,JSON.stringify({...receipt,scope:{...receipt.scope,tenantId:'other'}}));
 assert.throws(()=>exportPrivateFixturePackage(source,root,'delivery',env),/SCOPE_MISMATCH/);
 fs.writeFileSync(manifest,JSON.stringify(receipt));
 fs.writeFileSync(path.join(source,'index.html'),'changed');
 assert.throws(()=>exportPrivateFixturePackage(source,root,'delivery',env),/checksum_mismatch/);
 assert.equal(fs.existsSync(path.join(root,'delivery')),false);
});
