import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

// Only for synthetic tests. Bind fixture results to a loopback site and create
// the same private policy structure used by the report staging workflow.
export function prepareDashboardFixture(directory,site,origin='http://127.0.0.1'){
 const url=new URL(origin);
 if(url.protocol!=='http:'||!['127.0.0.1','localhost','[::1]'].includes(url.hostname))
  throw Error('LOOPBACK_FIXTURE_REQUIRED');
 const file=path.join(directory,'results.json'),report=JSON.parse(fs.readFileSync(file,'utf8'));
 let count=0;
 function visit(suite,parent=''){
  const title=suite.title&&!suite.title.endsWith('.ts')?suite.title:parent;
  for(const spec of suite.specs||[])for(const result of spec.tests||[]){
   if(title.split(' · ')[0]!==site)throw Error('FIXTURE_SITE_MISMATCH');
   result.annotations??=[];
   const matches=result.annotations.filter(a=>['checkout-scope','fixture-render-scope'].includes(a.type));
   if(matches.length>1)throw Error('FIXTURE_SCOPE_MISMATCH');
   const existing=matches[0];
   if(existing){
    const scope=JSON.parse(existing.description);
    if(scope.origin!==url.origin||!['local','fixture'].includes(scope.environment))throw Error('FIXTURE_SCOPE_MISMATCH');
   }else{
    const id='fixture-'+createHash('sha256').update(JSON.stringify([site,spec.file,spec.title])).digest('hex');
    result.annotations.push({type:'fixture-render-scope',description:JSON.stringify({
     client:'synthetic-fixture',environment:'fixture',origin:url.origin,id,variant:'default'})});
   }
   count++;
  }
  for(const child of suite.suites||[])visit(child,title);
 }
 for(const suite of report.suites||[])visit(suite);
 if(!count)throw Error('EMPTY_FIXTURE');
 fs.writeFileSync(file,JSON.stringify(report),{mode:0o600});
 const scopePath=path.join(directory,'fixture-scope.json'),policyPath=path.join(directory,'fixture-policy.json');
 fs.writeFileSync(scopePath,JSON.stringify({target:url.origin,paths:['/']}),{mode:0o600});
 fs.writeFileSync(policyPath,JSON.stringify({testScopePath:scopePath,storePath:path.join(directory,'fixture.sqlite'),
  scope:{tenantId:'fixture',orderId:'fixture-order',runId:'fixture-run'}}),{mode:0o600});
 return {QA_REPORT_SITE:site,QA_SYNTHETIC_DEMO:'1',QBE_LOCAL_POLICY:policyPath};
}

// Dashboard finding identities include the scope and browser. Match the
// failing specifications themselves when checking a synthetic history.
export function fixtureFailureIdentities(directory,title){
 const report=JSON.parse(fs.readFileSync(path.join(directory,'results.json'),'utf8')),ids=[];
 function visit(suite,parent=''){
  const name=suite.title&&!suite.title.endsWith('.ts')?suite.title:parent;
  for(const spec of suite.specs||[])if(spec.title===title)for(const result of spec.tests||[]){
   if(result.status!=='unexpected')continue;
   const annotation=result.annotations.find(a=>a.type==='checkout-scope');
   const scope=annotation?JSON.parse(annotation.description):null;
   ids.push(scope?JSON.stringify([scope.client,scope.environment,scope.origin,scope.id,scope.variant,result.projectName]):
    `${name} › ${spec.title} (${result.projectName})`);
  }
  for(const child of suite.suites||[])visit(child,name);
 }
 for(const suite of report.suites||[])visit(suite);
 return ids.sort();
}
