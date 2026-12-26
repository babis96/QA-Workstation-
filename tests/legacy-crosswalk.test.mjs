import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {legacyReferences,buildLegacyCrosswalk} from '../lib/legacy-crosswalk.mjs';

test('legacy ranges preserve namespaces and exclude current phase IDs',()=>{
 const refs=legacyReferences('REPORT-TB017–023 / TB059–061 / CP-002 / L01–L04 / L-01');
 assert.equal(refs.filter(r=>r.namespace==='REPORT-TB').length,7);
 assert.equal(refs.filter(r=>r.namespace==='TB').length,3);
 assert.equal(refs.filter(r=>r.namespace==='CP').length,1);
 assert.equal(refs.filter(r=>r.namespace==='L').length,4);
 assert.ok(refs.every(r=>r.id!=='L-01'));
 assert.throws(()=>legacyReferences('TB-061–059'),/INVALID_LEGACY_RANGE/);
});
test('a missing pinned definition cannot silently become a mapping',()=>{
 const manifest={sources:[{key:'tb',namespace:'TB',stream:'workstation',format:'tb-table',first:1,last:1}]};
 assert.throws(()=>buildLegacyCrosswalk({manifest,documents:{tb:''}}),/DEFINITION_COUNT/);
});
test('the checked-in crosswalk keeps collisions and missing definitions explicit',()=>{
 const report=JSON.parse(fs.readFileSync(new URL('../config/product-legacy-crosswalk.json',import.meta.url),'utf8'));
 assert.equal(report.requirements.length,200);assert.equal(report.fixes.length,92);assert.equal(report.packages.length,53);
 const cp=report.legacyEntries.filter(x=>x.id==='CP-002');
 assert.deepEqual(cp.map(x=>x.stream).sort(),['ai','registry']);
 const tb=report.legacyEntries.filter(x=>x.id==='TB-001');
 assert.deepEqual(tb.map(x=>x.namespace).sort(),['COMPETITIVE-TB','TB']);
 const missing=report.legacyEntries.filter(x=>x.definitionStatus==='reference-only');
 assert.ok(missing.length>0&&missing.every(x=>x.title===null&&x.source&&x.line>0));
 assert.ok(report.phaseIndex.planning.some(x=>x.id==='A'));
 assert.ok(report.phaseIndex.scenarioAliases.some(x=>x.alias==='E-01'));
 assert.ok(report.phaseIndex.product.some(x=>x.id==='L'));
 assert.ok(report.legacyEntries.some(x=>x.namespace==='L'&&x.id==='L01'));
});
test('all candidate links resolve without equating historical and current IDs',()=>{
 const report=JSON.parse(fs.readFileSync(new URL('../config/product-legacy-crosswalk.json',import.meta.url),'utf8'));
 const keys=new Set(report.legacyEntries.map(x=>x.key)),fixes=new Set(report.fixes.map(x=>x.id));
 assert.equal(keys.size,report.legacyEntries.length);
 for(const r of report.requirements){
  for(const ref of r.references)for(const key of ref.targets)assert.ok(keys.has(key));
  for(const id of r.fixCandidates)assert.ok(fixes.has(id));
 }
 for(const entry of report.legacyEntries)for(const id of entry.candidateFixes)assert.ok(fixes.has(id));
});
