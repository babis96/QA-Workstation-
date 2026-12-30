import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import {assertClientArtifactValues,assertClientPdfPrivacy} from '../lib/client-artifact-privacy.mjs';
import {writePrivateExport,writePrivateBundle} from '../lib/legacy-private-output.mjs';
import {projectClipboardText} from '../lib/dashboard-clipboard.mjs';
import {captureMaskedFixture} from '../lib/fixture-screenshot.mjs';

test('private trace, log and temporary outputs reject distinct canaries before writing',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-output-privacy-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const trace={request:{headers:[['Authorization','PRIVATE_TRACE_A']]}};
 assert.throws(()=>assertClientArtifactValues(trace),/PRIVACY/);
 assert.throws(()=>writePrivateExport(path.join(root,'trace.json'),Buffer.from(JSON.stringify(trace)),{root}),/PRIVACY/);
 assert.throws(()=>writePrivateExport(path.join(root,'run.txt'),Buffer.from('Cookie: PRIVATE_LOG_B'),{root}),/PRIVACY/);
 assert.throws(()=>writePrivateExport(path.join(root,'temporary.json'),Buffer.from(JSON.stringify({email:'PRIVATE_TEMP_C@merchant.test'})),{root}),/PRIVACY/);
 assert.deepEqual(fs.readdirSync(root),[]);
 writePrivateExport(path.join(root,'safe.txt'),Buffer.from('Status: completed'),{root});
 assert.equal(fs.readFileSync(path.join(root,'safe.txt'),'utf8'),'Status: completed');
});

test('clipboard projection drops private lines and rejects unreviewed content',()=>{
 const raw='Cookie: PRIVATE_CLIPBOARD_D\nStatus: completed\nPRIVATE_CLIPBOARD_E';
 assert.equal(projectClipboardText(raw,'output'),'Status: completed');
 assert.throws(()=>projectClipboardText('PRIVATE_CLIPBOARD_E','output'),/CLIPBOARD_REVIEW_REQUIRED/);
 assert.throws(()=>projectClipboardText(raw,'unknown'),/CLIPBOARD_REVIEW_REQUIRED/);
});

test('real PDF text and screenshot masks protect separate output formats',{timeout:120000},async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-visual-privacy-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 try{
  const page=await browser.newPage({viewport:{width:640,height:480}});
  await page.setContent('<p>PRIVATE_PDF_F@merchant.test</p>');
  const privatePdf=await page.pdf({format:'A4'});
  assert.throws(()=>assertClientPdfPrivacy(privatePdf),/PRIVACY/);
  await page.setContent('<p>Reviewed public result</p><input data-private style="position:absolute;left:30px;top:100px;width:200px;height:40px" value="PRIVATE_IMAGE_G">');
  assert.equal(assertClientPdfPrivacy(await page.pdf({format:'A4'})),true);
  const masked=await captureMaskedFixture(page);
  const pixel=await page.evaluate(async png=>{
   const image=new Image();image.src='data:image/png;base64,'+png;await image.decode();
   const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
   const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
   return [...ctx.getImageData(130,120,1,1).data];
  },masked.toString('base64'));
  assert.deepEqual(pixel,[255,0,255,255]);
  // Images without a verified evidence receipt cannot be exported.
  assert.throws(()=>writePrivateBundle(root,{'capture.png':masked},{root}),/EVIDENCE_REQUIRED/);
  assert.deepEqual(fs.readdirSync(root),[]);
 }finally{await browser.close();}
});
