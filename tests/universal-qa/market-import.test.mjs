import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync,mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { prepareProspectImport,prospectsCsv } from '../../lib/universal-qa/market-import.mjs';

const sample=JSON.parse(readFileSync(new URL('../../docs/universal-qa/market/italy-public-research-20270101.json',import.meta.url)));
test('public research is bounded, valid and clearly unqualified',()=>{
  const records=prepareProspectImport(sample);
  assert.equal(records.length,11);assert.equal(new Set(records.map(r=>r.segment)).size,7);
  assert.throws(()=>prepareProspectImport([sample[0],sample[0]]),/DUPLICATE/);
  assert.throws(()=>prepareProspectImport([{...sample[0],proofRuns:['run']}]),/IMPORT_PROOFS/);
  assert.throws(()=>prepareProspectImport([{...sample[0],website:'http://localhost'}]));
});
test('batch preview does not write, import preserves existing records and CSV escapes formulas',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-market-'));let store;
  try{
    createKeyFile(join(dir,'key'));const key=loadKey(join(dir,'key'));
    const token=issueToken(key,{tenant:'tenant',project:'project',role:'operator',subject:'op'});
    store=openWorkspaceStore({file:join(dir,'db'),key});
    assert.equal(store.previewProspectImport(token,sample).length,11);assert.equal(store.listProspects(token).length,0);
    const first=store.importProspects(token,sample);assert.equal(first.created.length,11);
    const second=store.importProspects(token,[{...sample[0],name:'Changed'}]);
    assert.equal(second.created.length,0);assert.equal(second.skipped.length,1);
    const rows=store.listProspects(token);assert.ok(rows.some(x=>x.name===sample[0].name));
    rows[0].name='=1+1';assert.ok(prospectsCsv(rows).includes('"\'=1+1"'));
    const invalid=[sample[0],{...sample[1],website:'http://bad'}];
    assert.throws(()=>store.importProspects(token,invalid));assert.equal(store.listProspects(token).length,11);
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
