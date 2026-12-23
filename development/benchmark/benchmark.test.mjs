import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('./market-2026-12-23.json',import.meta.url)));
test('dated source and price integrity',()=>{
 assert.match(d.date,/^\d{4}-\d{2}-\d{2}$/);
 for(const p of d.plans){assert.ok(d.sources[p.source]?.startsWith('https://'));assert.ok(Number.isSafeInteger(p.usd)&&p.usd>0);assert.equal(p.billing,'annual');assert.ok(p.unit);}
 assert.equal(new Set(d.plans.map(p=>p.source+'/'+p.plan)).size,d.plans.length);
});
test('annualized published prices retain distinct billing units',()=>{
 const annual=Object.fromEntries(d.plans.map(p=>[p.plan,p.usd*12]));
 assert.equal(annual['Automate Desktop'],1188);assert.equal(annual.Starter,288);assert.equal(annual.Enterprise,936);
});
test('fixture evidence and unknowns are explicit',()=>{
 assert.equal(d.baseline.pass,29);assert.match(d.baseline.commit,/^[a-f0-9]{40}$/);
 for(const r of d.matrix){if(['fixture-pass','synthetic-only'].includes(r.local))assert.ok(Number.isInteger(r.test)&&r.test<=d.baseline.pass&&r.test>0);else assert.equal(r.test,null);}
 assert.ok(d.matrix.some(r=>r.local==='gap'));assert.ok(d.limitations.length>=4);
});
