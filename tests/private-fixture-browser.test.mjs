import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync,execFileSync} from 'node:child_process';
const repo=fileURLToPath(new URL('../',import.meta.url));
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-fixture-browser-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const env={...process.env};
 delete env.NODE_TEST_CONTEXT;
 for(const key of Object.keys(env))if(/^(?:QA_|QBE_|PHASE_)/.test(key))delete env[key];
 return {root,env:{...env,QA_PRIVATE_LEGACY_OUTPUT_ROOT:root}};
}
test('shop proof exports its real browser PDF only to the private root',{timeout:240000},t=>{
 const {root,env}=fixture(t);
 const run=spawnSync(process.execPath,[path.join(repo,'scripts/shop-proof.mjs'),'--out-dir',root],
  {cwd:root,env,encoding:'utf8',timeout:220000,maxBuffer:4000000});
 assert.equal(run.status,0,run.stderr||run.error?.message);
 assert.match(run.stdout,/SHOP_OK/);
 assert.deepEqual(fs.readdirSync(root),['report.pdf']);
 const pdf=path.join(root,'report.pdf');
 assert.equal(fs.statSync(pdf).mode&0o077,0);
 const text=execFileSync('pdftotext',[pdf,'-'],{encoding:'utf8'});
 for(const word of ['NO-GO','66.00','62.00'])assert.ok(text.includes(word),word);
});
test('premium browser PDFs and visual checks are published privately after validation',{timeout:360000},t=>{
 const {root,env}=fixture(t);
 const run=spawnSync(process.execPath,['--test',path.join(repo,'scripts/test-premium-v4.mjs')],{
  cwd:repo,env:{...env,PHASE_PDF_DIR:root},encoding:'utf8',timeout:340000,maxBuffer:6000000});
 assert.equal(run.status,0,run.stderr+'\n'+run.stdout);
 assert.match(run.stdout,/isolated EL\/EN premium PDFs pass physical and visual checks/);
 assert.doesNotMatch(run.stdout,/# (?:SKIP|TODO)|skipped 1/i);
 assert.deepEqual(fs.readdirSync(root).sort(),['el','en','premium-el.pdf','premium-en.pdf']);
 for(const lang of ['el','en']){
  const pdf=path.join(root,'premium-'+lang+'.pdf'),visual=path.join(root,lang);
  assert.equal(fs.statSync(pdf).mode&0o077,0);
  assert.equal(fs.statSync(visual).mode&0o077,0);
  const checks=JSON.parse(fs.readFileSync(path.join(visual,'visual-checks.json'),'utf8'));
  assert.equal(checks.lang,lang);assert.ok(checks.pages>=8);
  assert.ok(fs.existsSync(path.join(visual,'page-01.png'))||fs.existsSync(path.join(visual,'page-1.png')));
 }
});
