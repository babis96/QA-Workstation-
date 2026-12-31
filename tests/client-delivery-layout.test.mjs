import test from 'node:test';
import assert from 'node:assert/strict';
import {clientDeliverySource,assertClientDeliveryLayout} from '../lib/client-delivery-layout.mjs';

test('primary HTML and PDF use the same localized premium render',()=>{
 for(const lang of ['el','en']){
  assert.equal(clientDeliverySource('index.html',lang),'premium-'+lang+'.html');
  assert.equal(clientDeliverySource('report.pdf',lang),'premium-'+lang+'.pdf');
  assert.equal(clientDeliverySource('premium-'+lang+'.pdf',lang),'premium-'+lang+'.pdf');
 }
});
test('rejects unsupported language and unexpected files',()=>{
 assert.throws(()=>clientDeliverySource('report.pdf','fr'),/LANGUAGE_INVALID/);
 assert.throws(()=>clientDeliverySource('../report.pdf','el'),/FILE_INVALID/);
 assert.throws(()=>clientDeliverySource('premium-en.pdf','el'),/FILE_INVALID/);
});
test('publication rejects legacy or mismatched primary files',()=>{
 const a='a'.repeat(64),b='b'.repeat(64);
 const m={premiumLanguage:'el',files:{'index.html':a,'report.pdf':b,'premium-el.html':a,'premium-el.pdf':b}};
 assert.equal(assertClientDeliveryLayout(m),true);
 assert.throws(()=>assertClientDeliveryLayout({files:m.files}),/PREMIUM_REQUIRED/);
 assert.throws(()=>assertClientDeliveryLayout({...m,files:{...m.files,'report.pdf':a}}),/LAYOUT_MISMATCH/);
 assert.throws(()=>assertClientDeliveryLayout({...m,files:{...m.files,'premium-el.html':'bad'}}),/LAYOUT_MISMATCH/);
});
