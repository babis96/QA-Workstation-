import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {mergeEcjaSpecifications} from '../lib/ecja-specifications.mjs';
const catalog=JSON.parse(fs.readFileSync(new URL('../lib/ecja-catalog.json',import.meta.url)));
const specs=JSON.parse(fs.readFileSync(new URL('../lib/ecja-specifications.json',import.meta.url)));
test('six specification tables join by unique ID independent of row order',()=>{
 const reordered=structuredClone(specs);reordered.tables[1].reverse();
 const rows=mergeEcjaSpecifications(catalog,reordered);
 assert.equal(rows.length,121);
 assert.ok(rows.every(r=>r.specifications.length===6));
 assert.deepEqual(rows[0].specifications[1],specs.tables[1][0].fields);
});
test('missing, duplicate, mismatched and malformed specification rows are rejected',()=>{
 for(const damage of [
  d=>d.tables[0].pop(),
  d=>d.tables[1][1].id=d.tables[1][0].id,
  d=>d.tables[2][0].id='ECJA-T999',
  d=>d.tables[3][0].fields.pop(),
  d=>d.tables[4][0].fields[0]='different title',
  d=>d.source='different'
 ]){
  const bad=structuredClone(specs);damage(bad);
  assert.throws(()=>mergeEcjaSpecifications(catalog,bad),/ECJA_SPEC/);
 }
 const badCatalog=structuredClone(catalog);badCatalog.cases[1].id=badCatalog.cases[0].id;
 assert.throws(()=>mergeEcjaSpecifications(badCatalog,specs),/ECJA_CATALOG/);
});
