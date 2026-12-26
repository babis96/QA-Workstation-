import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {discoveryFamilies,validateDiscoveryFamilies,createDiscoveryFamilyCorpus} from '../fixtures/discovery-family-corpus.mjs';
import {discoverFixture} from '../lib/phase-eh-discovery.mjs';

test('discovery corpus has distinct families and no page leakage across splits',()=>{
 assert.deepEqual(validateDiscoveryFamilies(discoveryFamilies),{families:30,pages:60,splits:{train:15,validation:5,test:10}});
 const duplicate=[...discoveryFamilies];duplicate[1]={...duplicate[1],pages:duplicate[0].pages};
 assert.throws(()=>validateDiscoveryFamilies(duplicate),/CORPUS_PAGE_LEAKAGE/);
 const sameLayout=[...discoveryFamilies];sameLayout[1]={...sameLayout[1],pages:[
  sameLayout[0].pages[0].replace('Harbor','Different label'),sameLayout[1].pages[1]]};
 assert.throws(()=>validateDiscoveryFamilies(sameLayout),/CORPUS_STRUCTURE_LEAKAGE/);
 const sameFamily=[...discoveryFamilies];sameFamily[1]={...sameFamily[1],id:sameFamily[0].id};
 assert.throws(()=>validateDiscoveryFamilies(sameFamily),/CORPUS_FAMILY_INVALID/);
 const badSplit=[...discoveryFamilies];badSplit[0]={...badSplit[0],split:'test'};
 assert.throws(()=>validateDiscoveryFamilies(badSplit),/CORPUS_SPLIT_INVALID/);
});
test('read-only discovery classifies all 60 synthetic family pages',{timeout:900000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-discovery-families-')),previous=process.env.QBE_LOCAL_POLICY;
 const policy=path.join(dir,'policy.json'),scope={tenantId:'tenant_a',orderId:'corpus_a',runId:'corpus_run'};
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:path.join(dir,'state.sqlite'),
  request:{requests:20,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 t.after(()=>{if(previous===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=previous;
  fs.rmSync(dir,{recursive:true,force:true});});
 const corpus=await createDiscoveryFamilyCorpus(),counts={train:0,validation:0,test:0};
 try{
  for(const family of discoveryFamilies){
   for(const [index] of family.pages.entries()){
    const result=await discoverFixture(corpus.url+'/'+family.id+'/'+index,{limit:1,
     executablePath:process.env.QA_EH_CHROMIUM||undefined});
    assert.equal(result.errors.length,0,family.id+'/'+index);
    assert.equal(result.platform.platform,family.expected,family.id+'/'+index);
    assert.deepEqual([...result.platform.matches].sort(),[...family.matches].sort(),family.id+'/'+index);
    assert.equal(result.executionAuthorized,false);
    counts[family.split]++;
   }
  }
  assert.deepEqual(counts,{train:30,validation:10,test:20});
  assert.ok(corpus.hits.every(h=>['GET','HEAD'].includes(h.method)));
  t.diagnostic('Synthetic family pages '+JSON.stringify(counts));
 }finally{await corpus.close();}
});
