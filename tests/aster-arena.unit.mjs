import test from 'node:test';
import assert from 'node:assert/strict';
import {CHECKS,HOSTED,normalize,validateOrigin,validatePlan,checkoutDiscoveryBlocker} from '../lib/aster-arena.mjs';
const id='12345678-1234-1234-1234-123456789abc';
const plan={version:1,targets:[{caseId:id,url:HOSTED+'/arena/t/'+id,api:HOSTED+'/api/arena/target/'+id}]};
test('only the approved hosted origin or numeric loopback is accepted',()=>{
  assert.equal(validateOrigin(HOSTED),HOSTED);
  assert.equal(validateOrigin('http://127.0.0.1:4173'),'http://127.0.0.1:4173');
  for(const s of ['https://example.com','http://localhost:4173','http://127.0.0.1.evil:4173','https://user:pass@'+new URL(HOSTED).host, // qa-allow-secret synthetic invalid URL
    HOSTED+'/arena',HOSTED+'?x=1'])assert.throws(()=>validateOrigin(s));
});
test('plans cannot redirect to a foreign origin or duplicate cases',()=>{
  assert.equal(validatePlan(plan,HOSTED),plan);
  assert.throws(()=>validatePlan({...plan,targets:[...plan.targets,...plan.targets]},HOSTED));
  assert.throws(()=>validatePlan({...plan,targets:[{...plan.targets[0],api:'https://example.com'}]},HOSTED));
});
test('missing and blocked groups never become passes',()=>{
  const events=CHECKS.map(group=>({caseId:id,group,status:'pass',findings:[]}));
  assert.equal(normalize(plan,events)[0].status,'pass');
  assert.equal(normalize(plan,events,{[id]:'passed'})[0].status,'pass');
  assert.equal(normalize(plan,events,{[id]:'failed'})[0].checks.find(c=>c.id==='checkout').status,'blocked');
  assert.equal(normalize(plan,events,{})[0].status,'inconclusive');
  assert.equal(normalize(plan,events.slice(1))[0].status,'inconclusive');
  events[0].status='blocked';assert.equal(normalize(plan,events)[0].checks[0].status,'blocked');
  events[1]={...events[1],status:'fail',findings:[{code:'soft_404',evidence:'HTTP 200 observed'}]};
  const result=normalize(plan,events)[0];assert.equal(result.status,'fail');assert.equal(result.findings.length,1);
});

test('direct checkout only replaces a blocked search path with observed discovery evidence',()=>{
  const events=CHECKS.map(group=>({caseId:id,group,status:'pass',findings:[]}));
  events[0]={caseId:id,group:'catalog',status:'fail',findings:[{code:'catalog_500',evidence:'HTTP 503'}]};
  const native={[id]:'timedOut'},direct={[id]:'passed'};
  assert.equal(normalize(plan,events,native)[0].checks.find(c=>c.id==='checkout').status,'blocked');
  assert.equal(normalize(plan,events,native,direct)[0].checks.find(c=>c.id==='checkout').status,'pass');
  events[0]={caseId:id,group:'catalog',status:'pass',findings:[]};
  assert.equal(normalize(plan,events,native,direct)[0].checks.find(c=>c.id==='checkout').status,'blocked');
});
test('checkout discovery blockers are explicit and unknown failures remain failures',()=>{
 const url=HOSTED+'/arena/t/'+id;
 assert.equal(checkoutDiscoveryBlocker(503,{error:{code:'CATALOG_UNAVAILABLE'}},url),'CATALOG_UNAVAILABLE');
 assert.equal(checkoutDiscoveryBlocker(200,{products:[{sku:'L10',href:'?view=product&sku=X'}]},url),'BROKEN_PRODUCT_LINK');
 assert.equal(checkoutDiscoveryBlocker(200,{products:[{sku:'L10',href:'https://other.example/?sku=L10'}]},url),'BROKEN_PRODUCT_LINK');
 assert.equal(checkoutDiscoveryBlocker(200,{products:[{sku:'L10',href:'?view=product&sku=L10'}]},url),null);
 assert.equal(checkoutDiscoveryBlocker(503,{error:{code:'UNKNOWN'}},url),null);
});
