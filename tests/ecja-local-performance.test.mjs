import test from 'node:test';
import assert from 'node:assert/strict';
import {runLocalPerformanceCoverage,labMetricProvenance} from '../lib/ecja-local-performance-runner.mjs';
import {summarizeLab} from '../lib/competitive-performance.mjs';
test('cold lab observations retain provenance and third-party attribution', {timeout:120000},async()=>{
 const r=await runLocalPerformanceCoverage();
 assert.equal(r.complete,true,JSON.stringify(r.rows.map(x=>[x.id,x.reason])));
 assert.equal(r.independentlyCertified,false);assert.equal(r.releaseAuthorized,false);
 assert.equal(r.rows.find(x=>x.id==='ECJA-T100').evidence.result.attribution,'third-party');
 assert.equal(r.rows.find(x=>x.id==='ECJA-T101').evidence.result.fieldInp,null);
});
test('lab metrics reject field claims and correctly detect threshold breaches',()=>{
 assert.throws(()=>labMetricProvenance({measurementType:'field',fieldData:true,medians:{lcp:1,cls:0,ttfb:1}}),/LAB_PROVENANCE_INVALID/);
 const r=summarizeLab([{lcp:4000,cls:.3,ttfb:1500},{lcp:4100,cls:.4,ttfb:1600},{lcp:4200,cls:.5,ttfb:1700}],{lcp:3000,cls:.1,ttfb:800});
 assert.deepEqual(r.findings.map(x=>x.metric),['lcp','cls','ttfb']);
 assert.throws(()=>summarizeLab([{lcp:0,cls:0,ttfb:1},{lcp:1,cls:0,ttfb:1},{lcp:1,cls:0,ttfb:1}],{lcp:3,cls:.1,ttfb:8}),/INVALID_LAB_METRIC/);
});
