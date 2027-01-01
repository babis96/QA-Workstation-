import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import legacy from '../lib/legacy-json-ingestion.cjs';
import browser from '../lib/browser-evidence.cjs';
import accessibility from '../lib/accessibility-evidence.cjs';
import lab from '../lib/lab-comparison.cjs';
import {prepareDashboardFixture} from './helpers/prepare-dashboard-fixture.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const sample=()=>({site:'Fixture',client:'fixture',environment:'local',origin:'http://127.0.0.1',
 target:'/product',engine:'chromium',browser:'123.0',project:'desktop',config:{authDigest:null},
 n:3,measurementType:'lab',fieldData:false,thresholds:{lcp:4000,cls:.25,ttfb:800},
 runs:[{lcp:300,cls:0,ttfb:30},{lcp:100,cls:.2,ttfb:10},{lcp:200,cls:.1,ttfb:20}]});
const environment={engine:'chromium',version:'123.0',viewport:{width:1280,height:720},context:'desktop-context'};

test('legacy malformed JSON is quarantined without leaking its contents',()=>{
 const bad='{"password":"secret-value"';
 const q=legacy.ingestLegacyObject('slow',bad);
 assert.equal(q.ok,false);assert.equal(q.quarantine.reason,'INVALID_JSON');
 assert.match(q.quarantine.sha256,/^[a-f0-9]{64}$/);assert.doesNotMatch(JSON.stringify(q),/secret-value/);
 assert.equal(legacy.ingestLegacyObject('pricing','[]').quarantine.reason,'OBJECT_REQUIRED');
 assert.deepEqual(legacy.requireLegacyObject('manual-notes','{"bugs":[]}'),{bugs:[]});
 assert.throws(()=>legacy.requireLegacyObject('checkout-scope',bad),/LEGACY_JSON_QUARANTINED/);
});
test('lab comparison recomputes medians and refuses changed conditions or field data',()=>{
 const first=lab.normalizeLabSample(sample());
 assert.deepEqual(first.medians,{lcp:200,cls:.1,ttfb:20});
 assert.equal(first.fieldData,false);
 const second=lab.normalizeLabSample({...sample(),runs:sample().runs.map(r=>({...r,ttfb:r.ttfb+5}))});
 assert.equal(lab.compareLabSamples({...first,status:'expected'},{...second,status:'expected'}).delta.ttfb,5);
 for(const change of [{engine:'firefox'},{browser:'124.0'},{config:{authDigest:'a'.repeat(64)}},{n:5,runs:Array(5).fill(sample().runs[0])}]){
  const next=lab.normalizeLabSample({...sample(),...change});
  assert.ok(lab.compareLabSamples({...first,status:'expected'},{...next,status:'expected'}).reason);
 }
 assert.throws(()=>lab.normalizeLabSample({...sample(),fieldData:true}),/INVALID_LAB_SAMPLE/);
 assert.throws(()=>lab.normalizeLabSample({...sample(),medians:{lcp:1,cls:0,ttfb:1}}),/LAB_MEDIAN_MISMATCH/);
 assert.throws(()=>lab.normalizeLabSample({...sample(),config:{storageState:'/private/auth'}}),/INVALID_LAB_SAMPLE/);
 assert.throws(()=>lab.normalizeLabSample({...sample(),target:'/product?token=secret'}),/INVALID_LAB_SAMPLE/);
});
test('browser and accessibility evidence retain scope without raw selectors or private text',()=>{
 assert.deepEqual(browser.normalizeBrowserEvidence(environment),environment);
 assert.throws(()=>browser.normalizeBrowserEvidence({...environment,engine:'Pixel 7'}),/INVALID_BROWSER_EVIDENCE/);
 const matrix=browser.summarizeObservedBrowsers([{caseKey:'cart',evidence:environment,status:'expected'},{caseKey:'other',status:'skipped'}]);
 assert.equal(matrix.observations.length,1);assert.equal(matrix.unattributedCount,1);
 const element={targetSha256:accessibility.targetDigest(['#private-email']),path:'html > body:nth-of-type(1) > input:nth-of-type(1)'};
 const v={id:'label',impact:'serious',count:1,elements:[element]};
 assert.equal(accessibility.normalizeViolations([v])[0].elementsComplete,true);
 assert.doesNotMatch(JSON.stringify(accessibility.normalizeViolations([v])),/private-email/);
 assert.equal(accessibility.normalizeViolations([{id:'label',impact:null,count:1}])[0].elementsComplete,false);
 assert.throws(()=>accessibility.normalizeViolations([{...v,elements:[{...element,path:'#private-email'}]}]),/INVALID_ACCESSIBILITY_ELEMENT/);
});
test('dashboard quarantines optional data and refuses malformed scope and manual notes',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-legacy-evidence-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(dir,'dashboard.template.html'));
 function write(annotations){
  const result={stats:{startTime:'2026-01-01T00:00:00Z',expected:1},suites:[{title:'Fixture · checkout',specs:[{title:'cart',tests:[{
   projectName:'desktop',status:'expected',results:[{status:'passed'}],annotations
  }]}]}]};
  fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(result));return prepareDashboardFixture(dir,'Fixture');
 }
 const env=write([{type:'slow',description:'{"secret":"never-export"'},{type:'browser-evidence',description:JSON.stringify(environment)},
  {type:'performance-samples',description:JSON.stringify(sample())}]);
 const run=extra=>spawnSync(process.execPath,[path.join(root,'dashboard.mjs')],{cwd:dir,env:{...process.env,...env,...extra},encoding:'utf8'});
 let output=run();assert.equal(output.status,0,output.stderr);
 const history=JSON.parse(fs.readFileSync(path.join(dir,'docs/history.json'),'utf8')).at(-1);
 assert.equal(history.quarantinedAnnotations[0].reason,'INVALID_JSON');
 assert.equal(history.browserMatrix.observations[0].engine,'chromium');
 assert.equal(history.performance[0].medians.ttfb,20);
 assert.doesNotMatch(JSON.stringify(history),/never-export/);
 const notes=path.join(dir,'notes.json');fs.writeFileSync(notes,'{"secret":"never-export"');
 output=run({QA_MANUAL_FILE:notes});assert.notEqual(output.status,0);
 assert.match(output.stderr,/LEGACY_JSON_QUARANTINED/);assert.doesNotMatch(output.stderr,/never-export/);
 // Mandatory scope annotations are never silently dropped.
 const data=JSON.parse(fs.readFileSync(path.join(dir,'results.json'),'utf8'));
 data.suites[0].specs[0].tests[0].annotations.push({type:'checkout-scope',description:'{"secret":"never-export"'});
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(data));
 output=run();assert.notEqual(output.status,0);assert.match(output.stderr,/LEGACY_JSON_QUARANTINED/);
 assert.doesNotMatch(output.stderr,/never-export/);
});
test('browser-specific failures require distinct engines with comparable runtime conditions',()=>{
 const row=(engine,status,over={})=>({caseKey:'checkout',status,evidence:{...environment,engine,...over}});
 const summary=browser.summarizeObservedBrowsers([row('chromium','failed'),row('firefox','passed')]);
 assert.equal(summary.browserSpecificFailures.length,1);
 for(const rows of [
  [row('chromium','failed'),row('chromium','passed')],
  [row('chromium','failed'),row('firefox','passed',{viewport:{width:390,height:844}})],
  [row('chromium','failed'),row('firefox','passed',{context:'mobile-emulation'})],
  [row('chromium','failed'),row('firefox','passed'),row('webkit','failed')],
  [row('chromium','failed'),row('firefox','expected-failure')]
 ])assert.equal(browser.summarizeObservedBrowsers(rows).browserSpecificFailures.length,0);
});
