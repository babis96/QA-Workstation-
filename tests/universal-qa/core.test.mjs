import test from 'node:test';
import assert from 'node:assert/strict';
import { compilePlan, assertAdmission, digest, exactPath, profileFor, resolveCapability } from '../../lib/universal-qa/contracts.mjs';
import { assertBrowserMatrix } from '../../lib/universal-qa/transport.mjs';
import { observation, summarize, artifactReceipt, verifyArtifact, compare } from '../../lib/universal-qa/results.mjs';
import { makeDataset, cleanupLedger } from '../../lib/universal-qa/data.mjs';
import { newRun, transition } from '../../lib/universal-qa/lifecycle.mjs';
import { discoverLinks } from '../../lib/universal-qa/discovery.mjs';
import { formCases } from '../../lib/universal-qa/forms.mjs';

const grant = () => ({ id:'grant1', tenant:'tenant1', project:'project1', build:'build1',
  environment:'fixture', origin:'http://127.0.0.1:8123', revision:1, expiresAt:10000,
  revoked:false, costCents:0, paths:['/','/about'], actions:['read'] });
const step = () => ({ action:'read', target:'page', compare:'equals', expected:200 });
const plan = g => compilePlan({ profile:profileFor('website'), grant:g,
  cases:['/','/about'].map((path,i) => ({ id:'case'+i, capability:'navigation', path, steps:[step()] })) });

test('browser matrices require the matching engine and cannot silently use Chromium',()=>{
  const g=grant(),p=compilePlan({profile:profileFor('website'),grant:g,matrix:['firefox'],
    cases:[{id:'home',path:'/',capability:'navigation',steps:[step()]}]});
  assert.equal(p.cases[0].executable,true);
  assert.throws(()=>assertBrowserMatrix(p,{browserType:()=>({name:()=> 'chromium'})}),/BROWSER_MATRIX/);
  assert.doesNotThrow(()=>assertBrowserMatrix(p,{browserType:()=>({name:()=> 'firefox'})}));
  const multi=compilePlan({profile:profileFor('website'),grant:g,matrix:['chromium','firefox'],
    cases:[{id:'home',path:'/',capability:'navigation',steps:[step()]}]});
  assert.throws(()=>assertBrowserMatrix(multi,{browserType:()=>({name:()=> 'chromium'})}),/BROWSER_MATRIX/);
  assert.doesNotThrow(()=>assertBrowserMatrix(multi,{browserType:()=>({name:()=> 'firefox'})},'firefox'));
});
const admit = (p,g,over={}) => assertAdmission(p,g,{url:g.origin+'/',action:'read',now:1,...over});

test('canonical snapshots and immutable plans bind profile, scope and budget', () => {
  const g=grant(), p=plan(g);
  assert.equal(digest({a:1,b:2}),digest({b:2,a:1}));
  assert.equal(admit(p,g),true);
  assert.throws(()=>{p.cases[0].path='/bad';},TypeError);
  g.paths.push('/other');
  assert.throws(()=>admit(p,g),/GRANT_CHANGED/);
  assert.throws(()=>admit({...p,costCents:2},grant()),/PLAN_CHANGED/);
  assert.throws(()=>digest({a:undefined}),/VALUE_TYPE/);
  assert.throws(()=>digest(JSON.parse('{"__proto__":{}}')),/VALUE_KEY/);
});
test('admission denies expiry, revocation, changed build, extra path, action and origin', () => {
  const g=grant(), p=plan(g);
  for (const over of [{now:10000},{url:'http://localhost:8123/'},{url:g.origin+'/other'},
    {url:g.origin+'/?token=1'},{url:g.origin+'/#x'},{action:'submit'}])
    assert.throws(()=>admit(p,g,over));
  assert.throws(()=>admit(p,{...g,revoked:true}));
  assert.throws(()=>admit(p,{...g,build:'build2'}));
  assert.throws(()=>exactPath('/a%2fb'));
  assert.throws(()=>exactPath('/a/../b'));
  assert.throws(()=>exactPath('/a\\b'));
  assert.throws(()=>compilePlan({profile:profileFor('website'),grant:g,costCents:1,cases:[]}),/COST/);
});
test('unsupported capabilities and non-fixture environments never execute', () => {
  assert.equal(resolveCapability('saas','roles','read').available,false);
  const g=grant();
  const p=compilePlan({profile:profileFor('mobile'),grant:g,cases:[
    {id:'native',capability:'native-device',path:'/',steps:[step()]}]});
  assert.equal(p.cases[0].blockedReason,'driver_unavailable');
  assert.throws(()=>admit(p,g),/PLAN_SCOPE/);
  const live={...g,environment:'staging'}, q=plan(live);
  assert.equal(q.cases[0].blockedReason,'fixture_only');
  assert.throws(()=>admit(q,live),/PLAN_SCOPE/);
  assert.throws(()=>profileFor('website',2),/PROFILE_VERSION/);
});
test('duplicate cases and unauthorized actions fail compilation', () => {
  const c={id:'one',capability:'navigation',path:'/',steps:[step()]};
  assert.throws(()=>compilePlan({profile:profileFor('website'),grant:grant(),cases:[c,c]}),/DUPLICATE/);
  assert.throws(()=>compilePlan({profile:profileFor('website'),grant:grant(),
    cases:[{...c,steps:[{...step(),action:'submit'}]}]}),/ACTION_DENIED/);
});
test('results preserve errors, evidence and coverage without double counting', () => {
  const base={tenant:'t',project:'p',run:'r',caseId:'c',expected:200,actual:200,evidence:['ev1']};
  const pass=observation({...base,step:0}), fail=observation({...base,step:1,actual:404});
  const error=observation({...base,step:2,state:'error',reason:'driver timeout'});
  const blocked=observation({...base,step:3,state:'blocked',reason:'no permission'});
  const s=summarize([pass,fail,error,blocked]);
  assert.equal(s.decidedCoverage,0.5); assert.equal(s.passRate,0.5);
  assert.equal(s.counts.ERROR,1); assert.equal(s.counts.BLOCKED,1);
  assert.equal(summarize([]).passRate,null);
  assert.throws(()=>summarize([pass,pass]),/DUPLICATE/);
  assert.throws(()=>summarize([{...pass,verdict:'FAIL'}]),/CHANGED/);
  assert.throws(()=>observation({...base,step:0,evidence:[]}),/MISSING/);
  assert.equal(compare('contains','abc','xabc'),true);
  assert.equal(compare('exists',true,null),false);
});
test('artifact receipts bind tenant, run, bytes and expiry', () => {
  const access={tenant:'t',project:'p',run:'r'};
  const r=artifactReceipt({...access,caseId:'c',kind:'screenshot',bytesDigest:'a'.repeat(64),redacted:true,expiresAt:100});
  assert.equal(verifyArtifact(r,access,'a'.repeat(64),99),true);
  for(const [a,h,n] of [[{...access,tenant:'other'},'a'.repeat(64),1],
    [access,'b'.repeat(64),1],[access,'a'.repeat(64),100]])
    assert.throws(()=>verifyArtifact(r,a,h,n),/DENIED/);
  assert.throws(()=>artifactReceipt({...access,caseId:'c',kind:'log',bytesDigest:'a'.repeat(64),redacted:false,expiresAt:100}),/ARTIFACT/);
});
test('synthetic data is reproducible and cleanup cannot remove foreign records', () => {
  const seed={tenant:'t',project:'p',run:'r',seed:'s',count:3};
  const a=makeDataset(seed), b=makeDataset({...seed,tenant:'other'});
  assert.deepEqual(makeDataset(seed),a); assert.notEqual(a.records[0].id,b.records[0].id);
  assert.equal(cleanupLedger(a,[]).state,'quarantined');
  assert.throws(()=>cleanupLedger(a,[b.records[0].id]),/FOREIGN/);
  assert.equal(cleanupLedger(a,a.records.map(r=>r.id)).state,'clean');
  assert.throws(()=>makeDataset({...seed,count:101}),/COUNT/);
});
test('lifecycle rejects stale revisions, unclean runs and unverified delivery', () => {
  let r=newRun({id:'run',tenant:'t',project:'p',planDigest:'a'.repeat(64)});
  const move=(to,extra={},verify)=>transition(r,{to,expectedRevision:r.revision,planDigest:r.planDigest,reason:'test',...extra},verify);
  assert.throws(()=>move('delivered'),/STATE/);
  r=move('running');
  assert.throws(()=>move('paused',{expectedRevision:1}),/CONFLICT/);
  assert.throws(()=>move('reconciled'),/CLEANUP/);
  r=move('reconciled',{cleanup:'clean'}); r=move('reviewed');
  assert.throws(()=>move('approved'),/REVIEW/);
  r=move('approved',{proof:'test-proof'},({proof})=>proof==='test-proof');
  assert.throws(()=>move('delivered',{proof:'x'},()=>false),/REVIEW/);
});
test('discovery deduplicates and bounds links without fetching', () => {
  const d=discoverLinks({base:'http://127.0.0.1:8123/',allowedPaths:['/','/about'],limit:2,
    hrefs:['/about','#top','/about#x','/outside','https://example.test/','/about?token=x','javascript:void(0)']});
  assert.deepEqual(d.paths,['/about','/']);
  assert.equal(d.rejected.external,1); assert.equal(d.rejected.query,1);
  assert.equal(d.rejected.scope,1); assert.equal(d.rejected.invalid,1);
});
test('native form templates respect declared bounds and reject unsupported numeric rules', () => {
  assert.deepEqual(formCases({type:'checkbox',required:true}).map(c=>c.valid),[false,true]);
  const t=formCases({type:'text',required:true,minLength:3,maxLength:5});
  assert.deepEqual(t.map(c=>[c.name,c.valid]),[['empty',false],['validText',true],['belowMin',false],['min',true],['max',true],['aboveMax',false]]);
  const n=formCases({type:'number',min:2,max:6,step:2});
  assert.equal(n.find(c=>c.name==='aboveMax').valid,false);
  assert.throws(()=>formCases({type:'number',step:'0.1'}),/NUMBER_RULE/);
  assert.deepEqual(formCases({type:'hidden'}),[]);
});
