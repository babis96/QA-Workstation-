import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import evidence from '../lib/qbe-private-evidence.cjs';
test('real screenshot remains outside worktree',{timeout:30000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-shot-'));
 let browser;
 try{
  const repo=path.join(root,'repo');fs.mkdirSync(repo);fs.mkdirSync(path.join(repo,'.git'));
  await assert.rejects(evidence.capturePrivateScreenshot({screenshot(){throw Error('must not capture')}},path.join(repo,'shot.png')),/GIT_WORKTREE/);
  browser=await chromium.launch();
  const page=await browser.newPage();await page.setContent('<h1>Synthetic fixture</h1>');
  const dest=path.join(root,'shot.png');
  await evidence.capturePrivateScreenshot(page,dest);
  assert.ok(fs.statSync(dest).size>8);
  await assert.rejects(evidence.capturePrivateScreenshot(page,dest),/EXISTS/);
  assert.deepEqual(fs.readdirSync(repo),['.git']);
 }finally{if(browser)await browser.close();fs.rmSync(root,{recursive:true,force:true});}
});
