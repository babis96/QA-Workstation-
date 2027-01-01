import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';
import { issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { normalizeProspect,searchQueries } from '../../lib/universal-qa/market.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalCrud } from '../../lib/universal-qa/crud-fixture.mjs';

test('prospect qualification uses scoped approved proof, fresh sources and grant revocation',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-market-')),key=randomBytes(32);let now=Date.now();
  const store=openWorkspaceStore({file:join(dir,'workspace.sqlite'),key,clock:()=>now});
  const token=(role,subject=role,tenant='tenant')=>issueToken(key,{role,subject,tenant,project:'project'},now);
  const owner=token('owner'),operator=token('operator'),runner=token('runner'),reviewer=token('reviewer');
  const grant={id:'g',tenant:'tenant',project:'project',build:'b',origin:'http://127.0.0.1:12345',
    paths:['/records'],actions:['read','submit','update','delete'],environment:'fixture',revision:1,
    expiresAt:now+600000,revoked:false,costCents:0};
  const data={title:'Synthetic',status:'draft'};
  const s=(action,role,expected,extra={})=>({action,target:'status',compare:'equals',expected,
    input:{role,key:'item',...extra}});
  const plan=compilePlan({profile:profileFor('saas'),grant,cases:[{id:'crud',path:'/records',capability:'crud',
    steps:[s('submit','viewer',403,{data}),s('submit','editor',201,{data}),s('read','viewer',200),
      s('update','editor',200,{data,revision:1}),s('delete','admin',200,{revision:2})]}]});
  try{
    store.savePlan(operator,plan);const q=store.enqueue(operator,{id:'proof',planDigest:plan.digest});
    const lease=store.claim(runner,'proof',q.revision);
    const r=store.complete(runner,'proof',lease.secret,executeLocalCrud({plan,grant,run:'proof'}));
    store.review(reviewer,'proof',r.revision,r.reportDigest,'approve');
    const p={name:'Example SaaS',website:'https://www.example.com/',segment:'saas',needs:[],proofRuns:['proof'],
      sources:[{url:'https://example.com/product',kind:'product',observedAt:now,
        supports:['saas-crud','role-checks','workflow']}]};
    const saved=store.saveProspect(operator,p,0);
    assert.deepEqual(saved.assessment.matched,['role-checks','saas-crud']);
    assert.deepEqual(saved.assessment.gaps,['workflow']);
    assert.equal(saved.assessment.status,'capability-gap');assert.equal(saved.assessment.canSell,false);
    assert.equal(saved.website,'https://example.com/');
    const draft=store.scopedOffer(operator,saved.id);
    assert.equal(draft.state,'evidence-needed');
    assert.deepEqual(draft.demonstratedScope.map(x=>x.capability),['role-checks','saas-crud']);
    assert.equal(draft.price,'quote-required');
    assert.equal(draft.externalSend,'not_enabled');
    assert.throws(()=>store.scopedOffer(token('operator','other','other'),saved.id),/NOT_FOUND/);
    assert.throws(()=>store.saveProspect(operator,p,0),/PROSPECT_CONFLICT/);
    const other=token('operator','other','other');
    assert.deepEqual(store.listProspects(other),[]);
    const isolated=store.saveProspect(other,p,0);
    assert.deepEqual(isolated.assessment.unavailableProofRuns,['proof']);
    assert.equal(isolated.assessment.matched.length,0);
    assert.equal(store.revokeGrant(owner,'g').runs,1);
    const revoked=store.listProspects(operator)[0];
    assert.deepEqual(revoked.assessment.unavailableProofRuns,['proof']);
    assert.equal(revoked.assessment.matched.length,0);
    assert.equal(store.scopedOffer(operator,saved.id).demonstratedScope.length,0);
    assert.throws(()=>store.enqueue(operator,{id:'again',planDigest:plan.digest}),/GRANT_REVOKED/);
    assert.equal(store.revokeGrant(owner,'g').runs,0);
    now+=91*86400000;
    // Source age is checked independently of the caller's original assessment.
    const normalized=normalizeProspect(p,now);
    assert.equal(normalized.sources[0].observedAt,p.sources[0].observedAt);
  }finally{store.close();rmSync(dir,{recursive:true,force:true});}
});

test('public source input is bounded and search templates contain no invented leads',()=>{
  const p={name:'Company',website:'https://example.com',segment:'api',needs:[],sources:[],proofRuns:[]};
  for(const website of ['http://example.com','https://127.0.0.1','https://localhost','https://x.internal',
    'https://user:pass@example.com','https://example.com/?token=secret'])
    assert.throws(()=>normalizeProspect({...p,website}),/MARKET_URL/);
  assert.throws(()=>normalizeProspect({...p,needs:['invented']}),/CAPABILITY/);
  assert.throws(()=>normalizeProspect({...p,sources:[{url:'https://example.com',kind:'product',
    observedAt:Date.now()+10000,supports:[]}]}),/MARKET_SOURCE/);
  assert.ok(searchQueries('api','Italy').every(q=>q.endsWith('Italy')));
});

test('scoped drafts require fresh research and matching local proof',async()=>{
  const {assessProspect,buildScopedOffer}=await import('../../lib/universal-qa/market.mjs');
  const now=Date.now(),p={id:'p-example',revision:1,name:'Example',segment:'api',needs:[],
    sources:[{observedAt:now,supports:['rest-read']}]};
  const proof={id:'run',reportDigest:'a'.repeat(64),expiresAt:now+1000,claims:['rest-read']};
  const ready=assessProspect(p,[proof],now);
  assert.equal(ready.status,'local-demo-ready');
  assert.equal(buildScopedOffer({...p,assessment:ready}).state,'scope-review');
  assert.equal(buildScopedOffer({...p,assessment:ready}).externalSend,'not_enabled');
  assert.equal(assessProspect(p,[proof],now+91*86400000).status,'research-needed');
  assert.equal(buildScopedOffer({...p,assessment:assessProspect(p,[],now)}).state,'evidence-needed');
});
