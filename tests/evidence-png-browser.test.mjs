import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium,firefox,webkit} from 'playwright';
import {captureMaskedFixture} from '../lib/fixture-screenshot.mjs';
import {inspectEvidencePng} from '../lib/evidence-png.mjs';

test('real browser screenshots normalize before signing and preserve private masks',{timeout:120000},async()=>{
 const failures=[];
 for(const [name,type] of Object.entries({chromium,firefox,webkit})){
  let browser,page;
  try{
   browser=await type.launch();page=await browser.newPage({viewport:{width:640,height:480}});
   await page.setContent('<main>Fixture <input value="PRIVATE_CANARY"><span data-private>PRIVATE_CANARY</span></main>');
   const bytes=await captureMaskedFixture(page);
   assert.deepEqual(inspectEvidencePng(bytes),{width:640,height:480});
   assert.equal(bytes.includes(Buffer.from('PRIVATE_CANARY')),false);
  }catch(error){
   let structure;
   if(page)try{
    const raw=await page.screenshot({type:'png'}),chunks=[];
    for(let i=8;i+12<=raw.length&&chunks.length<100;){
     const n=raw.readUInt32BE(i),type=raw.toString('ascii',i+4,i+8);
     chunks.push([type,n]);if(n>raw.length-i-12)break;i+=n+12;
    }
    structure={size:raw.length,header:[...raw.subarray(16,29)],chunks};
   }catch{}
   failures.push({name,error:String(error.message).slice(0,400),structure});
  }
  finally{await browser?.close();}
 }
 assert.deepEqual(failures,[]);
});
