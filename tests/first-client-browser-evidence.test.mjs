import test from 'node:test';
import assert from 'node:assert/strict';
import {analyzeLocalFindings} from '../lib/product-report-analysis.mjs';

const scope={tenantId:'tenant-a',orderId:'order-a'};
const observation=(browser,over={})=>({...scope,rule:'broken-link',target:'checkout',browser,
 runId:'run-1',evidenceSha256:'a'.repeat(64),severity:'high',result:'observed',...over});

test('same-run browser evidence preserves engine and sorts deterministically',()=>{
 const inputs=[observation('webkit',{result:'blocked'}),observation('firefox'),observation('chromium')];
 const first=analyzeLocalFindings(scope,inputs),second=analyzeLocalFindings(scope,[...inputs].reverse());
 assert.deepEqual(first,second);
 assert.deepEqual(first.findings[0].evidence.map(x=>[x.browser,x.result]),
  [['chromium','observed'],['firefox','observed'],['webkit','blocked']]);
 assert.equal(first.findings[0].confidence,'single');
});
test('browser evidence does not merge conflicting outcomes for the same identity',()=>{
 const row=observation('chromium');
 assert.equal(analyzeLocalFindings(scope,[row,row]).findings[0].evidence.length,1);
 assert.throws(()=>analyzeLocalFindings(scope,[row,{...row,result:'not-reproduced'}]),/EVIDENCE_COLLISION/);
 const result=analyzeLocalFindings(scope,[row,observation('firefox',{result:'not-reproduced'})]);
 assert.equal(result.findings[0].confidence,'mixed');
});
test('separate browser runs require distinct evidence for repeated confidence',()=>{
 const a=observation('chromium');
 const b=observation('firefox',{runId:'run-2',evidenceSha256:'b'.repeat(64)});
 assert.equal(analyzeLocalFindings(scope,[a,b]).findings[0].confidence,'repeated');
 assert.equal(analyzeLocalFindings(scope,[a,{...b,evidenceSha256:a.evidenceSha256}]).findings[0].confidence,'single');
});
test('a non-reproduced observation alone cannot imply conflicting evidence',()=>{
 const result=analyzeLocalFindings(scope,[observation('chromium',{result:'not-reproduced'}),
  observation('firefox',{result:'blocked'})]);
 assert.equal(result.findings[0].confidence,'unconfirmed');
 assert.equal(result.findings[0].severity,'informational');
});
