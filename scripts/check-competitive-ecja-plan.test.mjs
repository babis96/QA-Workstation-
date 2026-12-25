import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog,planEcja} from '../lib/ecja-plan.mjs';
test('normative catalog retained and discovery cannot manufacture execution coverage',()=>{
 assert.equal(catalog.length,121);
 assert.deepEqual(catalog.map(c=>c.id),Array.from({length:121},(_,i)=>'ECJA-T'+String(i+1).padStart(3,'0')));
 const p=planEcja({adapter:'Shopify',capabilities:['search'],selectors:{search:'input'}},'chromium');
 assert.equal(p.cases.length,121);assert.equal(p.coverage.counts.blocked,121);assert.equal(p.coverage.executedCoverage,0);
 assert.ok(p.cases.every(c=>!c.executionAuthorized&&c.runner===null));
 assert.equal(p.cases[3].binding.status,'candidate');
});
