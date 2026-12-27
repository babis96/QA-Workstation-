import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {generateKeyPairSync} from 'node:crypto';
import evidence from '../lib/qbe-private-evidence.cjs';
test('real screenshot remains outside worktree',{timeout:30000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-shot-'));
 const keys=generateKeyPairSync('ed25519'),signer={signerId:'recorder_a',privateKey:keys.privateKey};
 const meta={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
  caseId:'case_a',engine:'chromium',viewport:{width:800,height:600},findingId:'b'.repeat(64)};
 const server=createServer((_,res)=>{res.setHeader('content-type','text/html');res.end('<h1>Synthetic fixture</h1>');});
 let browser;
 try{
  const repo=path.join(root,'repo');fs.mkdirSync(repo);fs.mkdirSync(path.join(repo,'.git'));
  const unused={screenshot(){throw Error('must not capture')}};
  await assert.rejects(evidence.capturePrivateScreenshot(unused,path.join(repo,'shot.png')),/SCOPE_REQUIRED/);
  await assert.rejects(evidence.capturePrivateScreenshot(unused,path.join(repo,'shot.png'),meta,signer),/GIT_WORKTREE/);
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  browser=await chromium.launch();
  const page=await browser.newPage({viewport:meta.viewport,serviceWorkers:'block'});
  await page.goto('http://127.0.0.1:'+server.address().port);
  const dest=path.join(root,'shot.png');
  await evidence.capturePrivateScreenshot(page,dest,meta,signer);
  assert.ok(fs.statSync(dest).size>8);
  const receipt=await evidence.verifyPrivateScreenshot(dest,{expected:meta,
   trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000});
  assert.equal(receipt.scope.tenantId,'tenant_a');
  await assert.rejects(evidence.capturePrivateScreenshot(page,dest,meta,signer),/EXISTS|EEXIST/);
  assert.deepEqual(fs.readdirSync(repo),['.git']);
 }finally{
  if(browser)await browser.close();
  if(server.listening){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
  fs.rmSync(root,{recursive:true,force:true});
 }
});
