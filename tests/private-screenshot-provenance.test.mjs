import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {generateKeyPairSync} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import evidence from '../lib/qbe-private-evidence.cjs';

const meta={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeRevision:'a'.repeat(64),
 caseId:'case_a',engine:'chromium',viewport:{width:800,height:600},findingId:'b'.repeat(64)};
test('private screenshot bytes and scope verify across a recorder restart', {timeout:30000},async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-evidence-proof-'));
 const server=http.createServer((_,res)=>{
  res.setHeader('content-type','text/html');
  res.end('<!doctype html><style>input,[data-private]{position:absolute;width:200px;height:40px;left:20px}input{top:20px}[data-private]{top:80px}</style>'+
   '<input value="SYNTHETIC_SECRET"><div data-private>qa.canary@example.invalid</div><h1>Fixture</h1>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch();
  const context=await browser.newContext({viewport:meta.viewport,serviceWorkers:'block'});
  const page=await context.newPage();await page.goto('http://127.0.0.1:'+server.address().port);
  const keys=generateKeyPairSync('ed25519'),file=path.join(root,'capture.png');
  const signer={privateKey:keys.privateKey,signerId:'recorder_a'};
  const options={expected:meta,trustedKeys:new Map([['recorder_a',keys.publicKey]]),maxAgeMs:60000};
  await assert.rejects(evidence.capturePrivateScreenshot(page,file),/SCOPE_REQUIRED/);
  await evidence.capturePrivateScreenshot(page,file,meta,signer);
  const record=await evidence.verifyPrivateScreenshot(file,options);
  assert.equal(record.scope.tenantId,'tenant_a');assert.equal(record.engine,'chromium');
  const png=fs.readFileSync(file);
  const pixels=await page.evaluate(async data=>{
   const image=new Image();image.src='data:image/png;base64,'+data;await image.decode();
   const c=document.createElement('canvas');c.width=image.width;c.height=image.height;
   const ctx=c.getContext('2d');ctx.drawImage(image,0,0);
   return [[120,40],[120,100]].map(([x,y])=>[...ctx.getImageData(x,y,1,1).data]);
  },png.toString('base64'));
  assert.deepEqual(pixels,[[255,0,255,255],[255,0,255,255]]);
  const publicPem=keys.publicKey.export({type:'spki',format:'pem'}).toString();
  const modulePath=fileURLToPath(new URL('../lib/qbe-private-evidence.cjs',import.meta.url));
  const childCode="const {verifyPrivateScreenshot}=require("+JSON.stringify(modulePath)+");"+
   "const o=JSON.parse(process.argv[2]);o.trustedKeys=new Map([['recorder_a',o.publicPem]]);"+
   "verifyPrivateScreenshot(process.argv[1],o).then(r=>console.log(r.sha256)).catch(()=>process.exitCode=1);";
  const child=await promisify(execFile)(process.execPath,['-e',childCode,file,JSON.stringify({
   expected:meta,maxAgeMs:60000,publicPem})]);
  assert.equal(child.stdout.trim(),record.sha256);
  await assert.rejects(evidence.capturePrivateScreenshot(page,file,meta,signer),/EXISTS|EEXIST/);
  await assert.rejects(evidence.verifyPrivateScreenshot(file,{...options,expected:{...meta,scope:{...meta.scope,tenantId:'other'}}}),/SCOPE_MISMATCH/);
  await assert.rejects(evidence.verifyPrivateScreenshot(file,{...options,trustedKeys:new Map()}),/SIGNER_UNTRUSTED/);
  await assert.rejects(evidence.verifyPrivateScreenshot(file,{...options,now:Date.now()+120000}),/EXPIRED/);
  fs.appendFileSync(file,'changed');
  await assert.rejects(evidence.verifyPrivateScreenshot(file,options),/BYTES_CHANGED/);
  fs.writeFileSync(file,png);
  const sidecar=file+'.receipt.json',receipt=JSON.parse(fs.readFileSync(sidecar,'utf8'));
  receipt.record.scopeRevision='c'.repeat(64);fs.writeFileSync(sidecar,JSON.stringify(receipt));
  await assert.rejects(evidence.verifyPrivateScreenshot(file,options),/SIGNATURE_INVALID/);
 }finally{
  await browser?.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
  fs.rmSync(root,{recursive:true,force:true});
 }
});
