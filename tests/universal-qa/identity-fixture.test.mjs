import test from 'node:test';
import assert from 'node:assert/strict';
import { identityExample } from '../../lib/universal-qa/identity-example.mjs';
import { runIdentityScenario,executeLocalIdentity } from '../../lib/universal-qa/identity-fixture.mjs';
import { validateIdentityScenario } from '../../lib/universal-qa/identity-spec.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
test('account lifecycle and roles run in a disposable fixture',()=>{
  for(const mode of ['account','roles']){
    const s=identityExample(mode),result=runIdentityScenario(s);
    assert.ok(result.trace.every(x=>x.matched));assert.equal(result.cleanup.remaining,0);
    const plan=compilePlan({profile:profileFor('saas'),grant:{id:'g',tenant:'t',project:'p',build:'b',
      origin:'http://127.0.0.1:8123',environment:'fixture',revision:1,expiresAt:Date.now()+600000,
      revoked:false,costCents:0,paths:['/records'],actions:['validate']},cases:[{id:mode,path:'/records',
        capability:mode,scenario:s,steps:[{action:'validate',target:'identityMismatches',compare:'equals',expected:0}]}]});
    const output=executeLocalIdentity({plan,grant:plan.grant,run:'run'});
    assert.equal(output.results[0].verdict,'PASS');
    assert.ok(!JSON.stringify(output.evidence).includes('cred-one'));
  }
});
test('expired verification, remembered sessions and revoked credentials are enforced',()=>{
  const s={version:1,mode:'account',events:[
    {op:'register',user:'alice',credential:'cred-one',token:'tok-v',expect:{status:'created'}},
    {op:'advance',ms:60000,expect:{status:'advanced'}},
    {op:'verify',user:'alice',token:'tok-v',expect:{status:'expired',verified:false}},
  ]};
  assert.ok(runIdentityScenario(s).trace.every(x=>x.matched));
  const a=identityExample('account');a.events.push(
    {op:'login',user:'alice',credential:'cred-one',token:'tok-old',remember:false,expect:{status:'denied'}},
    {op:'login',user:'alice',credential:'cred-two',token:'tok-new',remember:false,expect:{status:'authenticated'}},
    {op:'changePassword',user:'alice',token:'tok-new',previous:'cred-two',credential:'cred-three',
      expect:{status:'updated',sessionActive:false}},
    {op:'requestReset',user:'alice',token:'tok-verify',expect:{status:'denied'}},
    {op:'sso',user:'alice',expect:{status:'handoff_required'}});
  assert.ok(runIdentityScenario(a).trace.every(x=>x.matched));
});
test('unknown roles and executable input are rejected, mismatched expectations fail',()=>{
  const r=identityExample('roles');r.checks.push({role:'admin',action:'read',allowed:true});
  assert.throws(()=>validateIdentityScenario(r),/ROLES/);
  const a=identityExample('account');a.events[0].credential='real-password';
  assert.throws(()=>validateIdentityScenario(a),/EVENT/);
  const b=identityExample('roles');b.checks[1].allowed=true;
  assert.equal(runIdentityScenario(b).trace.filter(x=>!x.matched).length,1);
  assert.throws(()=>runIdentityScenario(identityExample('account'),()=>true),/STOPPED/);
});
test('remembered sessions outlive normal sessions and account removal revokes access',()=>{
  const s={version:1,mode:'account',events:[
    {op:'register',user:'alice',credential:'cred-one',token:'tok-v',expect:{status:'created'}},
    {op:'verify',user:'alice',token:'tok-v',expect:{status:'verified'}},
    {op:'login',user:'alice',credential:'cred-one',token:'tok-short',remember:false,expect:{status:'authenticated'}},
    {op:'login',user:'alice',credential:'cred-one',token:'tok-long',remember:true,expect:{status:'authenticated'}},
    {op:'advance',ms:60000,expect:{status:'advanced'}},
    {op:'profile',user:'alice',token:'tok-short',displayName:'Sample',expect:{status:'denied',sessionActive:false}},
    {op:'profile',user:'alice',token:'tok-long',displayName:'Sample',expect:{status:'updated',sessionActive:true}},
    {op:'remove',user:'alice',token:'tok-long',expect:{status:'removed',verified:false,sessionActive:false}},
    {op:'login',user:'alice',credential:'cred-one',token:'tok-again',remember:false,expect:{status:'denied'}}
  ]};
  assert.ok(runIdentityScenario(s).trace.every(x=>x.matched));
});
