import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,writeFileSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { startOwnedFixture } from '../../lib/universal-qa/owned-fixture.mjs';
import { graphqlExample,graphqlPlanExample } from '../../lib/universal-qa/graphql-example.mjs';
import { graphqlRequest } from '../../lib/universal-qa/graphql-spec.mjs';
import { executeLocalGraphql,validateGraphqlResponse } from '../../lib/universal-qa/graphql-fixture.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { runReservedFixture } from '../../lib/universal-qa/reserved-fixture.mjs';
import { buildReport } from '../../lib/universal-qa/evidence.mjs';

test('structured GraphQL operations validate transport, errors and partial data on a real local endpoint',async()=>{
  const fixture=await startOwnedFixture(),dir=mkdtempSync(join(tmpdir(),'uqa-graphql-')),old=process.env.QBE_LOCAL_POLICY;
  try{
    const good=graphqlPlanExample('graphql'),bad=graphqlPlanExample('graphql-error');
    const grant={id:'g',tenant:'tenant',project:'project',build:'b',origin:fixture.origin,paths:['/graphql'],
      actions:['read'],environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
    const c=structuredClone(good.cases[0]);c.id='success';const d=structuredClone(bad.cases[0]);d.id='missing';
    const plan=compilePlan({profile:profileFor('api'),grant,cases:[c,d]});
    const result=await executeLocalGraphql({plan,grant,run:'run'});
    assert.equal(result.summary.counts.PASS,2);assert.equal(buildReport({plan,run:'run',output:result}).clean,true);
    const policy={scope:{tenantId:'tenant',orderId:'project',runId:'run'},targetOrigin:fixture.origin,
      storePath:join(dir,'scheduler.sqlite'),request:{requests:3,bytes:100000,pages:3,durationMs:10000,costCents:0,freeVerified:true},
      limits:{requests:10,bytes:1000000,active:1}};
    const bytes=JSON.stringify(policy),p=join(dir,'policy');writeFileSync(p,bytes,{mode:0o600});process.env.QBE_LOCAL_POLICY=p;
    const reserved=await runReservedFixture({driver:'graphql',plan,grant,run:'run',
      policyDigest:createHash('sha256').update(bytes).digest('hex')});
    assert.equal(reserved.summary.counts.PASS,2);
    assert.equal(validateGraphqlResponse(graphqlExample,200,{data:{item:{id:'item',title:'ok'}},
      errors:[{message:'failed',path:['item','title'],extensions:{code:'BROKEN'}}]}).valid,false);
    assert.equal(validateGraphqlResponse(graphqlExample,200,{data:{item:{id:'item'}}}).valid,false);
    assert.equal(validateGraphqlResponse(graphqlExample,200,{data:{item:{id:'item',title:'ok'}},errors:null}).valid,false);
    const inject=structuredClone(graphqlExample);inject.selection[0].field='item) { mutation';
    assert.throws(()=>graphqlRequest(inject),/GRAPHQL_SELECTION/);
    const type=structuredClone(graphqlExample);type.variables.id=null;
    assert.throws(()=>graphqlRequest(type),/GRAPHQL_VARIABLE/);
  }finally{
    if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
    await fixture.close();rmSync(dir,{recursive:true,force:true});
  }
});
