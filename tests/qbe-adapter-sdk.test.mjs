import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
import {qualifyOwnedAdapter} from '../lib/qbe-adapter-qualification.mjs';
const require=createRequire(import.meta.url);
const {adapterCandidate,stageAdapterCandidate,capabilities}=require('../lib/qbe-adapter-sdk.cjs');
const {openAdapterRegistry}=require('../lib/qbe-adapter-registry.cjs');
const manifest=()=>({apiVersion:1,platform:'Shopify',version:'v1',mode:'read-only',
 selectors:Object.fromEntries(capabilities.map(c=>[c,'[data-qa="'+c+'"]']))});
test('adapter SDK stages immutable read-only selectors without activation',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-sdk-'));fs.chmodSync(dir,0o700);
 const registry=openAdapterRegistry(path.join(dir,'adapters.sqlite'));
 try{
  const c=adapterCandidate(manifest()),result=stageAdapterCandidate(registry,'tenant',manifest());
  assert.equal(result.candidateDigest,c.digest);assert.equal(result.active,false);
  assert.equal(registry.resolve('tenant','Shopify').version,'builtin');
  const altered=manifest();altered.selectors.cart='#different';
  assert.throws(()=>stageAdapterCandidate(registry,'tenant',altered),/IMMUTABLE/);
  for(const s of ['text=Buy','button >> click','[data-reference="target"]','javascript:alert(1)']){
   const bad=manifest();bad.selectors.cart=s;assert.throws(()=>adapterCandidate(bad),/MANIFEST_INVALID/);
  }
  assert.throws(()=>adapterCandidate({...manifest(),platform:'Unknown'}),/MANIFEST_INVALID/);
 }finally{registry.close();fs.rmSync(dir,{recursive:true,force:true});}
});
test('owned adapter qualification measures 100 read-only samples and blocks ambiguous controls',{timeout:120000},async()=>{
 const r=await qualifyOwnedAdapter(manifest());
 assert.equal(r.total,100);assert.equal(r.recoverable,80);assert.equal(r.recovered,80);
 assert.equal(r.ambiguous,20);assert.equal(r.blocked,20);assert.equal(r.wrong,0);
 assert.equal(r.actions,0);assert.equal(r.changedOutcomes,0);assert.equal(r.active,false);
 assert.equal(r.independentlyCertified,false);
});
test('wrong adapter selectors fail qualification without being promoted',{timeout:120000},async()=>{
 const m=manifest();m.selectors=Object.fromEntries(capabilities.map(c=>[c,'#control-cart']));
 const r=await qualifyOwnedAdapter(m);
 assert.ok(r.wrong>0);assert.equal(r.active,false);
 await assert.rejects(qualifyOwnedAdapter(m,{engine:'external'}),/ENGINE_INVALID/);
});
