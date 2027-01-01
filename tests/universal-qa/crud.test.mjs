import test from 'node:test';
import assert from 'node:assert/strict';
import { compilePlan,profileFor,resolveCapability } from '../../lib/universal-qa/contracts.mjs';
import { openCrudFixture,executeLocalCrud } from '../../lib/universal-qa/crud-fixture.mjs';

const grant={id:'grant',tenant:'tenant',project:'project',build:'build',origin:'http://127.0.0.1:12345',
  paths:['/records'],actions:['read','submit','update','delete'],environment:'fixture',revision:1,
  expiresAt:Date.now()+60000,revoked:false,costCents:0};
const item={title:'Synthetic record',status:'draft'},edit={title:'Updated',status:'active'};
const step=(action,role,target,expected,extra={})=>({action,target,compare:'equals',expected,
  input:{role,key:'item',...extra}});
function plan(steps,g=grant){return compilePlan({profile:profileFor('saas'),grant:g,
  cases:[{id:'crud',path:'/records',capability:'crud',steps}]});}

test('pinned CRUD scenario exercises permissions, optimistic revisions and cleanup',()=>{
  assert.equal(resolveCapability('saas','crud','update').driver,'local-crud-fixture');
  const steps=[
    step('read','viewer','status',404),
    step('submit','viewer','status',403,{data:item}),
    step('submit','editor','status',201,{data:item}),
    step('submit','editor','status',409,{data:item}),
    step('read','viewer','record',{key:'item',...item,revision:1}),
    step('update','editor','status',200,{data:edit,revision:1}),
    step('update','editor','status',409,{data:item,revision:1}),
    step('delete','editor','status',403,{revision:2}),
    step('delete','admin','status',200,{revision:2}),
    step('read','owner','status',404),
    step('submit','owner','status',201,{data:item})
  ];
  const p=plan(steps),r=executeLocalCrud({plan:p,grant,run:'run'});
  assert.equal(r.summary.counts.PASS,steps.length);
  assert.deepEqual(r.cleanup,{removed:1,remaining:0,state:'clean'});
  assert.equal(r.evidence.length,steps.length);
  assert.throws(()=>executeLocalCrud({plan:p,grant:{...grant,revoked:true},run:'run'}),/GRANT_CHANGED/);
  assert.throws(()=>executeLocalCrud({plan:p,grant,run:'run',isStopped:()=>true}),/STOPPED/);
  const altered=structuredClone(p);altered.cases[0].steps[2].input.data.title='Changed';
  assert.throws(()=>executeLocalCrud({plan:altered,grant,run:'run'}),/PLAN_CHANGED/);
});

test('fixture storage isolates tenants, projects and runs; cleanup touches only its scope',()=>{
  const fixture=openCrudFixture(),a={tenant:'a',project:'p',run:'r'},b={...a,tenant:'b'},
    c={...a,project:'q'},d={...a,run:'s'};
  try{
    for(const s of [a,b,c,d])assert.equal(fixture.apply(s,'/records','submit',{role:'owner',key:'item',data:item}).status,201);
    assert.equal(fixture.cleanup(a).removed,1);
    assert.equal(fixture.apply(a,'/records','read',{role:'viewer',key:'item'}).status,404);
    for(const s of [b,c,d])assert.equal(fixture.apply(s,'/records','read',{role:'viewer',key:'item'}).status,200);
  }finally{fixture.close();}
});

test('invalid inputs and out-of-scope writes cannot be compiled',()=>{
  assert.throws(()=>plan([step('submit','owner','status',201,{data:{...item,extra:true}})]),/CRUD_DATA/);
  assert.throws(()=>plan([step('update','owner','status',200,{data:item,revision:0})]),/CRUD_REVISION/);
  assert.throws(()=>plan([step('read','unknown','status',200)]),/CRUD_ROLE/);
  assert.throws(()=>plan([step('read','viewer','status',200,{key:'x;DROP TABLE records'})]),/UQA_ID/);
  assert.throws(()=>plan([step('delete','owner','status',200,{revision:1})],{...grant,actions:['read']}),/ACTION_DENIED/);
  const g={...grant,actions:['fill']},p=plan([{action:'fill',target:'status',compare:'equals',expected:200}],g);
  assert.equal(p.cases[0].executable,false);
  assert.equal(executeLocalCrud({plan:p,grant:g,run:'run'}).results[0].verdict,'BLOCKED');
});
