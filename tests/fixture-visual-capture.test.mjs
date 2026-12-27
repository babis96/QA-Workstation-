import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {chromium} from 'playwright';
import {runFixtureVisual} from '../scripts/init-visual-baseline.mjs';
import {readCompletedVisual} from '../lib/private-visual-evidence.mjs';
import {visualFixtureTarget} from '../lib/fixture-visual-capture.mjs';

const listen=server=>new Promise(resolve=>server.listen(0,'127.0.0.1',()=>resolve('http://127.0.0.1:'+server.address().port)));
const close=server=>new Promise(resolve=>server.close(resolve));
test('visual capture rejects nonfixture targets before creating output',async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-visual-test-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'client-config.json');
 for(const url of ['https://shop.example.invalid/','http://127.0.0.1:1234/?token=secret','http:'+'//user:pass@127.0.0.1/']){
  assert.throws(()=>visualFixtureTarget(url));
  fs.writeFileSync(file,JSON.stringify({slug:'tenant-a',baseUrl:url}));
  await assert.rejects(runFixtureVisual(file));
  assert.equal(fs.existsSync(path.join(root,'visual-baseline')),false);
 }
});
test('visual capture masks fields, blocks foreign resources and detects altered references',{timeout:120000},async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-visual-test-'));
 let externalHits=0,localHits=0,changed=false;
 const external=http.createServer((req,res)=>{externalHits++;res.end('foreign');});
 const foreign=await listen(external);
 const local=http.createServer((req,res)=>{
  localHits++;
  if(req.url==='/redirect'){res.writeHead(302,{location:foreign});return res.end();}
  res.setHeader('content-type','text/html');
  res.end('<!doctype html><html><body style="background:'+(changed?'#000000':'#ffffff')+
   '"><h1>Fixture shop</h1><input style="position:absolute;left:30px;top:100px;width:200px;height:40px" value="private fixture value"><img src="'+foreign+'/image"></body></html>');
 });
 const origin=await listen(local),file=path.join(root,'client-config.json'),dir=path.join(root,'visual-baseline');
 const previousPolicy=process.env.QBE_LOCAL_POLICY,policy=path.join(root,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'tenant-a',orderId:'order_a',runId:'run_a'},targetOrigin:origin,
  storePath:path.join(root,'state.sqlite'),request:{requests:150,bytes:20000000,costCents:0,freeVerified:true,pages:1,durationMs:30000},
  limits:{requests:2000,bytes:300000000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 t.after(()=>{if(previousPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=previousPolicy;});
 try{
  fs.writeFileSync(file,JSON.stringify({slug:'tenant-a',baseUrl:origin+'/'}));
  const first=await runFixtureVisual(file);
  assert.equal(first.status,'REFERENCE_ONLY');assert.equal(externalHits,0);
  assert.ok(readCompletedVisual(dir,{slug:'tenant-a',baseUrl:origin+'/'}));
  const meta=JSON.parse(fs.readFileSync(path.join(dir,'reference.json'),'utf8'));
  assert.equal(meta.browser,'chromium');assert.equal(meta.maskPolicy,'fixture-private-fields-v1');
  const browser=await chromium.launch();
  try{
   const page=await browser.newPage();
   const pixel=await page.evaluate(async data=>{
    const image=new Image();image.src='data:image/png;base64,'+data;await image.decode();
    const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
    const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
    return [...ctx.getImageData(130,120,1,1).data];
   },fs.readFileSync(path.join(dir,'desktop-home.png')).toString('base64'));
   assert.deepEqual(pixel,[255,0,255,255]);
  }finally{await browser.close();}
  assert.equal((await runFixtureVisual(file)).status,'PASS');assert.equal(externalHits,0);
  assert.equal(readCompletedVisual(dir,{slug:'tenant-a',baseUrl:origin+'/'}).comparison.comparison.status,'PASS');
  changed=true;
  const diff=await runFixtureVisual(file);
  assert.equal(diff.status,'DIFF_EXCEEDS_THRESHOLD');assert.ok(diff.diffPct>0.5);
  const ref=path.join(dir,'desktop-home.png');fs.appendFileSync(ref,'tampered');
  const before=localHits;await assert.rejects(runFixtureVisual(file),/REFERENCE_REVIEW_REQUIRED/);
  assert.equal(localHits,before);
  assert.equal(readCompletedVisual(dir,{slug:'tenant-a',baseUrl:origin+'/'}),null);
  const redirectDir=path.join(root,'redirect');fs.mkdirSync(redirectDir,{mode:0o700});
  const redirectCfg=path.join(redirectDir,'client-config.json');
  fs.writeFileSync(redirectCfg,JSON.stringify({slug:'tenant-a',baseUrl:origin+'/redirect'}));
  await assert.rejects(runFixtureVisual(redirectCfg));assert.equal(externalHits,0);
  assert.equal(fs.existsSync(path.join(redirectDir,'visual-baseline','reference.json')),false);
 }finally{await close(local);await close(external);fs.rmSync(root,{recursive:true,force:true});}
});
