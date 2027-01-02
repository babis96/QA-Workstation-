import test from 'node:test';
import assert from 'node:assert/strict';
import { validateStudioScenario } from '../../lib/universal-qa/studio-scenario.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';

export const scenario=()=>({version:1,variables:{name:'Sample User',team:'support'},steps:[
  {op:'goto',path:'/studio'},{op:'fill',target:'name',variable:'name'},
  {op:'select',target:'team',variable:'team'},{op:'check',target:'terms',value:true},
  {op:'click',target:'submit'},{op:'expectText',target:'result',value:'Request accepted'},
  {op:'expectValue',target:'name',variable:'name'}
]});
test('studio requires scoped paths, stable IDs, declared variables and an assertion',()=>{
  const valid=scenario();assert.equal(validateStudioScenario(valid,['/studio']),true);
  for(const change of [
    s=>s.steps[0].path='https://example.com/',
    s=>s.steps[1].target='#password',
    s=>s.steps[1].variable='secret',
    s=>s.steps[1].script='alert(1)',
    s=>s.steps=s.steps.filter(x=>!x.op.startsWith('expect')),
    s=>s.variables.name='x'.repeat(257),
    s=>s.steps[0].path='/../private'
  ]){const s=scenario();change(s);assert.throws(()=>validateStudioScenario(s,['/studio']));}
});
test('studio plan binds its initial path, expected result and fixture environment',()=>{
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:1234',
    environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0,
    paths:['/studio'],actions:['validate']};
  const item={id:'c',path:'/studio',capability:'studio',
    steps:[{action:'validate',target:'studioMismatches',compare:'equals',expected:0}],scenario:scenario()};
  const compile=(c,g=grant)=>compilePlan({profile:profileFor('website'),grant:g,cases:[c]});
  assert.equal(compile(item).cases[0].executable,true);
  assert.throws(()=>compile({...item,steps:[{...item.steps[0],expected:1}]}),/STUDIO_CONTRACT/);
  assert.throws(()=>compile(item,{...grant,environment:'staging'}),/STUDIO_CONTRACT/);
});
