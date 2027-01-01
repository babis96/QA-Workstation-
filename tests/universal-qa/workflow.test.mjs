import test from 'node:test';
import assert from 'node:assert/strict';
import { defineWorkflow, startWorkflow, advanceWorkflow } from '../../lib/universal-qa/workflow.mjs';

test('workflow checks role, observed state, immutable version and terminal transitions',()=>{
  const edge={from:'draft',to:'reviewed',action:'review',role:'manager',
    field:'approved',comparator:'equals',expected:true};
  const d=defineWorkflow({id:'ticket',version:1,initial:'draft',terminal:['reviewed'],transitions:[edge]});
  const s=startWorkflow(d,{ticket:'test1'});
  const act=(role,observed)=>advanceWorkflow(d,s,{action:'review',role,observed});
  assert.throws(()=>act('viewer',{approved:true}),/DENIED/);
  assert.throws(()=>act('manager',{}),/OBSERVATION/);
  assert.throws(()=>act('manager',{approved:false}),/GUARD/);
  const done=act('manager',{approved:true});
  assert.equal(done.state,'reviewed');assert.equal(done.events.length,1);
  assert.throws(()=>advanceWorkflow(d,done,{action:'review',role:'manager',observed:{approved:true}}),/DENIED/);
  assert.throws(()=>defineWorkflow({id:'x',version:1,initial:'draft',terminal:['reviewed'],transitions:[edge,edge]}),/AMBIGUOUS/);
});
