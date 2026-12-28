import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-retest-'));
const cli=path.join(root,'node_modules/@playwright/test/cli.js');
try{
  fs.writeFileSync(path.join(dir,'playwright.config.cjs'),`
    module.exports={workers:1,retries:0,reporter:[['json',{outputFile:'result.json'}]],
      metadata:{clientId:'demo',environment:'local',scopeRevision:1,baseUrl:'http://127.0.0.1/',
        baselineDigest:'a'.repeat(64),buildRevision:process.env.CASE_STAGE==='fault'?'broken':'fixed'},
      projects:['chromium','webkit'].map(browserName=>({name:browserName,use:{browserName}}))};
  `);
  fs.writeFileSync(path.join(dir,'checkout.spec.cjs'),`
    const {test,expect}=require('@playwright/test');
    test('Cart subtotal',async({page,browserName})=>{
      const stage=process.env.CASE_STAGE;
      test.skip(stage==='skip' && browserName==='webkit');
      const price=stage==='fault' && browserName==='webkit'?11:12;
      await page.setContent('<button onclick="document.querySelector(\\'output\\').textContent='+price+'*2">Add two</button><output></output>');
      await page.getByRole('button').click();
      expect(await page.locator('output').innerText()).toBe('24');
    });
  `);
  let first;
  for(const [stage,status,type] of [['fault',1,'new'],['skip',2,'pending-retest'],['healthy',0,'fixed'],['fault',1,'reopened']]){
    const run=spawnSync(process.execPath,[cli,'test'],{cwd:dir,env:{...process.env,NODE_PATH:path.join(root,'node_modules'),CASE_STAGE:stage},encoding:'utf8'});
    assert.equal(run.status,stage==='fault'?1:0,run.stdout+run.stderr);
    const data=JSON.parse(fs.readFileSync(path.join(dir,'result.json')));
    assert.equal(data.stats.expected,stage==='healthy'?2:1);
    assert.equal(data.stats.skipped,stage==='skip'?1:0);
    if(stage==='fault'){
      const failed=data.suites[0].specs[0].tests.find(t=>t.status==='unexpected');
      assert.equal(failed.projectName,'webkit');
      assert.match(failed.results[0].error.message,/22/);
    }
    fs.chmodSync(path.join(dir,'result.json'),0o600);
    const result=spawnSync(process.execPath,[path.join(root,'scripts/compare-runs.mjs'),'-','result.json',
      '--state','ledger.json','--write-state','--required','checkout.spec.cjs','--gate','--json'],{cwd:dir,encoding:'utf8'});
    assert.equal(result.status,status,result.stdout+result.stderr);
    const out=JSON.parse(result.stdout);
    const event=out.events[0];
    first??=event.id;
    assert.equal(event.id,first);
    assert.equal(event.type,type);
    console.log(stage,event.id,event.type,out.verdict);
  }
}finally{fs.rmSync(dir,{recursive:true,force:true})}
