import test from 'node:test';
import assert from 'node:assert/strict';
import { executeBrowserMatrix } from '../../lib/universal-qa/browser-matrix.mjs';
import { compilePlan,profileFor,digest } from '../../lib/universal-qa/contracts.mjs';
import { observation } from '../../lib/universal-qa/results.mjs';
import { collectEvidence } from '../../lib/universal-qa/evidence.mjs';
const browser=engine=>({browserType:()=>({name:()=>engine})});
function setup(){
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:8123',
    environment:'fixture',revision:1,expiresAt:Date.now()+600000,revoked:false,costCents:0,
    paths:['/'],actions:['read']};
  const plan=compilePlan({profile:profileFor('website'),grant,matrix:['chromium','firefox','webkit'],
    cases:[{id:'home',capability:'navigation',path:'/',steps:[{action:'read',target:'page',compare:'equals',expected:200}]}]});
  const execute=async({engine})=>{
    const receipt={engine},id='ev-'+digest(receipt);
    return {results:[observation({tenant:'t',project:'p',run:'run',caseId:'home',step:0,
      expected:200,actual:engine==='firefox'?500:200,evidence:[id]})],evidence:[{...receipt,id}]};
  };
  return {plan,grant,run:'run',execute,browsers:Object.fromEntries(plan.matrix.map(e=>[e,browser(e)]))};
}
test('matrix executes each engine and preserves failure and evidence',async()=>{
  const out=await executeBrowserMatrix(setup());
  assert.equal(out.results[0].verdict,'FAIL');assert.equal(out.results[0].actual,500);
  const receipts=collectEvidence(out),matrix=[...receipts.values()].find(x=>x.engines);
  assert.equal(matrix.engines.length,3);assert.equal(matrix.engines[1].results[0].verdict,'FAIL');
});
test('unavailable, mismatched and malformed engines cannot yield a pass',async()=>{
  const args=setup();args.browsers.firefox=null;args.browsers.webkit=browser('chromium');
  const original=args.execute;args.execute=async x=>{
    const result=await original(x);result.results=[];return result;
  };
  const out=await executeBrowserMatrix(args);assert.equal(out.results[0].verdict,'BLOCKED');
  assert.equal(out.evidence.at(-1).engines.length,3);
  assert.ok(out.evidence.at(-1).engines.every(e=>e.results[0].verdict==='BLOCKED'));
});
