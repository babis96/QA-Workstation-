import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {createHash,generateKeyPairSync} from 'node:crypto';
import {chromium} from 'playwright';
import {inspectSelector,inspectLocator,sealHealingApproval} from '../lib/competitive-selectors.mjs';
import {proposeFixtureHealing,validateFixtureSelectorHealing} from '../lib/qbe-selector-verification.mjs';
import {resolveReadSelector} from '../lib/phase-eh-discovery.mjs';

const fingerprint={tag:'button',type:'button',name:'Search',selector:'#old',contextSelector:'#search',actionKey:'search'};
const sha=s=>createHash('sha256').update(s).digest('hex');
const launch=()=>chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
test('real DOM inspection rejects overlays, decoys and ambiguous selectors', {timeout:30000},async()=>{
 const browser=await launch();
 try{
  const page=await browser.newPage({viewport:{width:800,height:600}});
  const form=inside=>'<form id="search">'+inside+'</form>';
  const button=(id,action='search',extra='')=>'<button type="button" id="'+id+'" data-qa-action="'+action+'" '+extra+'>Search</button>';
  await page.setContent(form(button('new')+button('delete','delete')));
  assert.equal((await inspectSelector(page,fingerprint)).candidate,'#new');
  await page.setContent(form(button('new')+button('duplicate')));
  assert.equal((await inspectSelector(page,fingerprint)).status,'blocked');
  await page.setContent(form(button('new','search','disabled')));
  assert.equal((await inspectSelector(page,fingerprint)).status,'blocked');
  await page.setContent(form(button('new','search','style="display:none"')));
  assert.equal((await inspectLocator(page,'#new')).actionable,false);
  await page.setContent(form(button('new','search','style="position:absolute;left:50px;top:50px;width:100px;height:40px"'))+
   '<div style="position:absolute;left:40px;top:40px;width:130px;height:70px;z-index:5"></div>');
  assert.equal((await inspectSelector(page,fingerprint)).status,'blocked');
  await page.setContent(form(button('old','delete')+button('new')));
  assert.equal((await inspectSelector(page,fingerprint)).status,'blocked');
 }finally{await browser.close();}
});
test('guarded fresh browser validates a reviewed read without executing actions', {timeout:60000},async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-healing-')),policy=path.join(root,'policy.json');
 const previous=process.env.QBE_LOCAL_POLICY,scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 let variant='good';const hits=[];
 const server=http.createServer((req,res)=>{
  hits.push([req.method,req.url]);res.setHeader('content-type','text/html');
  const extra=variant==='resource'?'<img src="/mutation">':'';
  res.end('<!doctype html><form id="search"><button id="new" type="button" data-qa-action="search" '+
   (variant==='disabled'?'disabled':'')+'>Search</button></form>'+extra+
   '<script>fetch("/mutation",{method:"POST"})</script>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(async()=>{
  server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
  fs.rmSync(root,{recursive:true,force:true});
  if(previous===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=previous;
 });
 const url='http://127.0.0.1:'+server.address().port+'/cart';
 fs.writeFileSync(policy,JSON.stringify({scope,targetOrigin:new URL(url).origin,storePath:path.join(root,'state.sqlite'),
  request:{requests:20,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:1000,bytes:100000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 const browser=await launch();
 try{
  const page=await browser.newPage({javaScriptEnabled:false});await page.goto(url);
  const {proposal}=await proposeFixtureHealing(page,{scope,baseRevision:1,targetDigest:sha(url),fingerprint,
   failure:{id:'a'.repeat(64),operation:'read',outcome:'failed'}});
  assert.ok(proposal);
  const recorderKeys=generateKeyPairSync('ed25519'),recorder={recorderId:'recorder_a',privateKey:recorderKeys.privateKey};
  const trustedRecorderKeys=new Map([['recorder_a',recorderKeys.publicKey]]);
  const options={...(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{}),recorder};
  const validation=await validateFixtureSelectorHealing(url,proposal,options);
  const keys=generateKeyPairSync('ed25519'),issuedAt=Date.now();
  const approval=sealHealingApproval(proposal,validation,{reviewerId:'reviewer_a',privateKey:keys.privateKey,issuedAt,expiresAt:issuedAt+60000,trustedRecorderKeys});
  const result=await resolveReadSelector(page,{primary:'#old',fingerprint,approvedHealing:{proposal,validation,approval,
   trust:{scope,currentRevision:1,trustedRecorderKeys,trustedKeys:new Map([['reviewer_a',keys.publicKey]])}}});
  assert.equal(result.status,'approved-read');assert.equal(result.executionAuthorized,false);
  variant='disabled';await assert.rejects(validateFixtureSelectorHealing(url,proposal,options),/VALIDATION_FAILED/);
  variant='resource';for(let i=0;i<3;i++)await assert.rejects(validateFixtureSelectorHealing(url,proposal,options),/VALIDATION_DOCUMENT/);
  assert.ok(hits.every(([method,route])=>method==='GET'&&route==='/cart'));
 }finally{await browser.close();}
});
