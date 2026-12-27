import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {assertClientArtifactText,assertClientPdfPrivacy} from '../lib/client-artifact-privacy.mjs';
import {cleanText} from '../lib/phase-privacy.mjs';

test('client artifact text rejects credentials and personal information',()=>{
 assert.equal(assertClientArtifactText('QA report · total 24 EUR · Authorization: [REDACTED]'),true);
 assert.equal(assertClientArtifactText('password=[REDACTED] next sentence'),true);
 assert.throws(()=>assertClientArtifactText('password=[REDACTED] Authorization: Bearer abcdef123456'),/PRIVACY_REVIEW_REQUIRED/);
 for(const raw of ['password=secret-value','access_token=secret-value','Authorization: Bearer secret-value']){
  const once=cleanText(raw);assert.equal(cleanText(once),once);assert.doesNotMatch(once,/secret-value/);
 }
 for(const text of ['Authorization: Bearer abcdef123456','password=secret-value','buyer@merchant.test',
  '123-45-6789','+39 333 123 4567','token=secret-value','eyJhbGciOiJIUzI1NiJ9.abc.xyz'])
  assert.throws(()=>assertClientArtifactText(text),/CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED/);
 assert.throws(()=>assertClientPdfPrivacy(Buffer.from('not a PDF')),/CLIENT_ARTIFACT_PDF_INVALID/);
});
test('actual printed client PDFs are scanned before release',{timeout:120000},async()=>{
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 try{
  const page=await browser.newPage({offline:true,serviceWorkers:'block'});
  await page.setContent('<!doctype html><p>QA report total 24 EUR</p>');
  const safe=await page.pdf({format:'A4'});
  assert.equal(assertClientPdfPrivacy(safe),true);
  await page.setContent('<!doctype html><p>Authorization: Bearer CANARY_119</p><p>buyer@merchant.test</p>');
  const unsafe=await page.pdf({format:'A4'});
  assert.throws(()=>assertClientPdfPrivacy(unsafe),/CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED/);
 }finally{await browser.close();}
});
