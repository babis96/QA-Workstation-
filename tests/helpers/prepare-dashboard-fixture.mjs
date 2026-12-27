import fs from 'node:fs';
import path from 'node:path';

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
   const existing=result.annotations.find(a=>a.type==='checkout-scope');
   if(existing){
    const scope=JSON.parse(existing.description);
    if(scope.origin!==url.origin||!['local','fixture'].includes(scope.environment))throw Error('FIXTURE_SCOPE_MISMATCH');
   }else result.annotations.push({type:'checkout-scope',description:JSON.stringify({
    client:'synthetic-fixture',environment:'fixture',origin:url.origin,id:'fixture',variant:'default'})});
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
