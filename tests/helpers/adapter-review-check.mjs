import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync,sign} from 'node:crypto';
import registryModule from '../../lib/qbe-adapter-registry.cjs';
import {adapters,observeCapabilities} from '../../lib/competitive-adapters.mjs';
import {discoverFixture} from '../../lib/phase-eh-discovery.mjs';
import {createShop} from '../../fixtures/phase-eh-shops.mjs';

// Test-only reviewer and private files. Production reviewers retain their own keys.
export async function checkAdapterReview(page,counts,context){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-adapter-review-'));
 const previous=process.env.QA_ADAPTER_REVIEW_TRUST_PATH;
 const {privateKey,publicKey}=generateKeyPairSync('ed25519');
 const trust=path.join(dir,'trust.json'),benchmarkFile=path.join(dir,'benchmark.json');
 fs.writeFileSync(trust,JSON.stringify({reviewers:[{id:'reviewer_a',tenantId:'tenant_a',role:'adapter-reviewer',
  publicKey:publicKey.export({type:'spki',format:'pem'})}]}),{mode:0o600});
 process.env.QA_ADAPTER_REVIEW_TRUST_PATH=trust;
 const registry=registryModule.openAdapterRegistry(path.join(dir,'versions.sqlite'));
 const signed=payload=>({payload,signature:sign(null,registryModule.adapterReviewSigningBytes(payload),privateKey).toString('base64')});
 try{
  const platform='Shopify',tenant='tenant_a',builtin=registry.resolve(tenant,platform);
  const selectors={...adapters.Shopify,cart:context.candidateCartSelector},candidateDigest=registry.stage(tenant,platform,'v1',selectors);
  assert.throws(()=>registry.stage(tenant,platform,'v1',{...selectors,cart:'#other'}),/IMMUTABLE/);
  assert.equal(registry.resolve('tenant_b',platform).version,'builtin');
  const benchmark={...counts,candidateDigest,changedOutcomes:0};
  fs.writeFileSync(benchmarkFile,JSON.stringify(benchmark),{mode:0o600});
  const now=Date.now(),payload={tenantId:tenant,platform,from:'builtin',to:'v1',action:'activate',
   candidateDigest,benchmarkSha256:registryModule.adapterEvidenceDigest(benchmark),reviewerId:'reviewer_a',
   issuedAt:now-1000,expiresAt:now+60000};
  const transition={tenant,platform,from:'builtin',to:'v1',action:'activate',benchmarkFile};
  const proof=signed(payload);
  assert.throws(()=>registry.transition({...transition,proof:{...proof,payload:{...payload,expiresAt:now+90000}}}),/SIGNATURE_INVALID/);
  assert.throws(()=>registry.transition({...transition,proof:signed({...payload,expiresAt:now-1})}),/SCOPE_INVALID/);
  const invalid={...benchmark,recovered:0};
  fs.writeFileSync(benchmarkFile,JSON.stringify(invalid),{mode:0o600});
  assert.throws(()=>registry.transition({...transition,proof:signed({...payload,benchmarkSha256:registryModule.adapterEvidenceDigest(invalid)})}),/BENCHMARK_INVALID/);
  fs.writeFileSync(benchmarkFile,JSON.stringify(benchmark),{mode:0o600});
  assert.equal(registry.transition({...transition,proof}),'v1');
  assert.throws(()=>registry.transition({...transition,proof}),/VERSION_CONFLICT/);
  await page.setContent('<main><a id="new-cart">Cart</a></main>');
  const active=await observeCapabilities(page,platform,{registry,tenantId:tenant});
  assert.equal(active.adapterVersion,'v1');assert.ok(active.capabilities.includes('cart'));
  const shop=context?.store?await createShop(0):null;
  const discovery=shop?{limit:1,executablePath:context.executablePath,policyDigest:context.policyDigest,
   journal:{store:context.store,scope:context.scope,bindingDigest:'e'.repeat(64),resume:true},adapterRegistry:registry}:null;
  try{
   if(shop){
    const observed=await discoverFixture(shop.url,discovery);
    assert.equal(observed.pages[0].adapter.version,'v1');assert.equal(observed.pages[0].adapter.digest,candidateDigest);
   }
  const rollback=signed({...payload,from:'v1',to:'builtin',action:'rollback',
   candidateDigest:builtin.digest,benchmarkSha256:null});
  assert.equal(registry.transition({tenant,platform,from:'v1',to:'builtin',action:'rollback',proof:rollback}),'builtin');
  const restored=await observeCapabilities(page,platform,{registry,tenantId:tenant});
  assert.equal(restored.adapterVersion,'builtin');assert.ok(!restored.capabilities.includes('cart'));
   if(shop)await assert.rejects(discoverFixture(shop.url,discovery),/DISCOVERY_JOURNAL_SCOPE_CHANGED/);
  }finally{await shop?.close();}
 }finally{
  registry.close();
  if(previous===undefined)delete process.env.QA_ADAPTER_REVIEW_TRUST_PATH;else process.env.QA_ADAPTER_REVIEW_TRUST_PATH=previous;
  fs.rmSync(dir,{recursive:true,force:true});
 }
}
