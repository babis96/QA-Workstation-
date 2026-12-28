#!/usr/bin/env node
// Exercise the exact synthetic screenshot path for one browser, with stage markers.
import assert from 'node:assert/strict';
import {chromium,firefox,webkit} from 'playwright';
import {captureMaskedFixture} from '../lib/fixture-screenshot.mjs';
import {inspectEvidencePng} from '../lib/evidence-png.mjs';

const engines={chromium,firefox,webkit};
const name=process.argv[2];
if(process.argv.length!==3||!Object.hasOwn(engines,name)){
 console.error('Usage: node scripts/qa-browser-capture-diagnose.mjs chromium|firefox|webkit');
 process.exitCode=2;
}else{
 let browser;
 const start=Date.now();
 const stage=label=>console.log(JSON.stringify({browser:name,stage:label,elapsedMs:Date.now()-start}));
 try{
  stage('launch');
  browser=await engines[name].launch();
  stage('new-page');
  const page=await browser.newPage({viewport:{width:640,height:480}});
  stage('set-content');
  await page.setContent('<main>Fixture <input value="PRIVATE_CANARY"><span data-private>PRIVATE_CANARY</span></main>');
  stage('capture-and-verify-mask');
  const bytes=await captureMaskedFixture(page);
  stage('inspect-png');
  assert.deepEqual(inspectEvidencePng(bytes),{width:640,height:480});
  assert.equal(bytes.includes(Buffer.from('PRIVATE_CANARY')),false);
  stage('close');
  await browser.close();
  browser=undefined;
  stage('complete');
 }catch(error){
  console.error(JSON.stringify({browser:name,stage:'error',message:String(error?.message||error).slice(0,2000)}));
  process.exitCode=1;
 }finally{
  if(browser)await browser.close().catch(error=>{
   console.error(JSON.stringify({browser:name,stage:'cleanup-error',message:String(error?.message||error).slice(0,1000)}));
   process.exitCode=1;
  });
 }
}
