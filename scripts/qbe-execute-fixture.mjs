import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
import {planFixtureExecution} from '../lib/qbe-execution-plan.mjs';
import fs from 'node:fs';
import storeModule from '../lib/qbe-store.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
import consent from '../lib/qbe-recurring.cjs';
import delivery from '../lib/qbe-delivery.cjs';
import guards from '../lib/qbe-recurring-guard.cjs';
const target=assertFixtureTarget(process.argv[2]).href;
const policy=JSON.parse(fs.readFileSync(process.env.QBE_LOCAL_POLICY,'utf8'));
const plan=planFixtureExecution({orderId:policy.scope.orderId});
const scripts={smoke:'run-playwright-smoke.mjs',api:'run-api-contracts.mjs',a11y:'run-a11y-audit.mjs',performance:'run-perf-budget.mjs'};
const recurring=process.argv.includes('--recurring');
const store=recurring?storeModule.openStore(policy.storePath):null;
let recurringScope=null,recurringDigest=null,guard=null,finished=false,interrupted=false;
try{
if(recurring){
 const config=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policy.testScopePath),'utf8'));
 if(config.target!==target)throw Error('recurring_target_mismatch');
 const admission=consent.loadRecurringConsent(policy,config);
 recurringDigest=admission.configDigest;
 const due=store.dueRecurring(policy.scope.tenantId).find(j=>j.orderId===policy.scope.orderId&&j.scopeDigest===admission.configDigest);
 if(!due||due.due<admission.firstDue)throw Error('RECURRING_DUE_INVALID');
 const candidate={...policy.scope,runId:consent.recurringRunId(policy.scope,delivery.canonicalScopeDigest(config),due.due)};
 if(!store.claimRecurring(candidate,config))throw Error('recurring_claim_denied');
 recurringScope=candidate;
 guard=guards.createRecurringExecutionGuard({store,scope:recurringScope,admission,
  readConsent:()=>consent.loadRecurringConsent(policy,JSON.parse(
   fs.readFileSync(privatePath.assertPrivatePath(policy.testScopePath),'utf8')))});

}
const results=[];
const childEnv={...process.env};delete childEnv.NODE_TEST_CONTEXT;
const fixtureTests={financial:['../tests/qbe-financial-browser.test.mjs','chromium'],firefox:['../tests/qbe-financial-browser.test.mjs','firefox'],webkit:['../tests/qbe-financial-browser.test.mjs','webkit'],'payment-fixture':['../tests/qbe-payment-plan.test.mjs','planned payment fixture']};
for(const shard of plan.plan.scheduled){
 if(recurring){
  guard.check();
 }
 if(Object.hasOwn(fixtureTests,shard.id)){
 const [file,pattern]=fixtureTests[shard.id];
 try{
 const {stdout}=await promisify(execFile)(process.execPath,['--test','--test-reporter=tap','--test-name-pattern',pattern,fileURLToPath(new URL(file,import.meta.url))],{env:{...childEnv,QBE_SHARED_FIXTURE_POLICY:process.env.QBE_LOCAL_POLICY},timeout:shard.estimatedMinutes*60000,maxBuffer:1048576,signal:guard?.signal});
 guard?.check();
 const passed=Number(stdout.match(/^# pass (\d+)\s*$/m)?.[1]||0);
 results.push({id:shard.id,status:passed>0?'PASS':'UNVERIFIED',coverage:'synthetic_self_test_only'});
 }catch{guard?.check();results.push({id:shard.id,status:'FAILED_OR_BLOCKED',coverage:'synthetic_self_test_only'});}
 continue;
 }
 if(!Object.hasOwn(scripts,shard.id)){results.push({id:shard.id,status:'NOT_IMPLEMENTED'});continue;}

 try{
 const {stdout}=await promisify(execFile)(process.execPath,[fileURLToPath(new URL(scripts[shard.id],import.meta.url))],{env:{...process.env,QA_TARGET_URL:target,QBE_SCREENSHOT_PATH:'',QA_PERF_REQUESTS:'5',QA_PERF_CONCURRENCY:'1'},timeout:shard.estimatedMinutes*60000,maxBuffer:1048576,signal:guard?.signal});
 guard?.check();
 const report=JSON.parse(stdout);
 const status=report.overallStatus??report.status;
 results.push({id:shard.id,status:['PASS','WARN','FAIL'].includes(status)?status:'UNVERIFIED'});
 }catch{guard?.check();results.push({id:shard.id,status:'FAILED_OR_BLOCKED'});}
}
guard?.check();
const complete=results.every(r=>r.status==='PASS')&&!plan.plan.partial;
if(recurring){
 guard.check();
 store.recordRecurringObservation(recurringScope,recurringDigest,results.map(({id,status})=>({id,status})),!plan.plan.partial&&results.every(r=>['PASS','WARN','FAIL'].includes(r.status)));
 store.completeRecurring(recurringScope,complete?'PASS':'FAIL',guard.stopGeneration);finished=true;
}
console.log(JSON.stringify({mode:'fixture',liveAuthorized:false,...(recurringScope?{recurringRunId:recurringScope.runId}:{}),results,uncovered:plan.plan.uncovered,customerCertified:false,complete:results.every(r=>r.status==='PASS')&&!plan.plan.partial}));

}catch(error){interrupted=error.message==='RECURRING_ADMISSION_REVOKED';throw error;}finally{try{if(recurringScope&&!finished)store.completeRecurring(recurringScope,interrupted||guard?.signal.aborted?'STOPPED':'FAIL');}finally{guard?.close();store?.close();}}
