import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
import {planFixtureExecution} from '../lib/qbe-execution-plan.mjs';
import fs from 'node:fs';
import storeModule from '../lib/qbe-store.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
const target=assertFixtureTarget(process.argv[2]).href;
const policy=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(process.env.QBE_LOCAL_POLICY),'utf8'));
const scopeStore=storeModule.openStore(policy.storePath);
import {planOrderFinancialCases} from '../lib/onboarding/order-financial-plan.mjs';
let marketplaceOrder,financialRules=null,financialPlan=null,scopeDigest=null;
try{marketplaceOrder=scopeStore.hasMarketplaceIntake(policy.scope);}finally{scopeStore.close();}
if(marketplaceOrder||policy.marketplaceIntakePath||policy.marketplaceSitesPath){
 if(!policy.marketplaceIntakePath||!policy.marketplaceSitesPath||!policy.testScopePath)throw Error('marketplace_scope_required');
 const read=p=>JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(p),'utf8'));
 const intake=read(policy.marketplaceIntakePath),cfg=read(policy.marketplaceSitesPath),execution=read(policy.testScopePath);
 const {default:delivery}=await import('../lib/qbe-delivery.cjs');
 const {default:marketplace}=await import('../lib/qbe-marketplace-intake.cjs');
 if(marketplace.reviewMarketplaceIntake(intake).state!=='operator_review_required'||cfg.sites?.length!==1||assertFixtureTarget(cfg.sites[0].baseURL).href!==target||execution.target!==target)throw Error('marketplace_scope_invalid');
 scopeDigest=delivery.canonicalScopeDigest(execution);
 const digest=delivery.canonicalScopeDigest({intake,site:cfg.sites[0]});
 const bindingStore=storeModule.openStore(policy.storePath);
 try{const record=bindingStore.getOnboardingResult(policy.scope);if(!record?.preflightPassed||!record.discoveryPassed||record.intakeScopeDigest!==digest||execution.intakeScopeDigest!==digest)throw Error('marketplace_scope_digest_mismatch');
 financialRules=cfg.sites[0].checkoutScope?.journeys?.[0]?.businessRules?.financialRules??null;
 if(financialRules){financialPlan=planOrderFinancialCases(financialRules);if(!record.financialPlan||delivery.canonicalScopeDigest(record.financialPlan)!==delivery.canonicalScopeDigest(financialPlan))throw Error('financial_plan_digest_mismatch');}
 else if(record.financialPlan)throw Error('financial_plan_digest_mismatch');
 }finally{bindingStore.close();}
}
const plan=planFixtureExecution({orderId:policy.scope.orderId});
const scripts={smoke:'run-playwright-smoke.mjs',api:'run-api-contracts.mjs',a11y:'run-a11y-audit.mjs',performance:'run-perf-budget.mjs'};
const recurring=process.argv.includes('--recurring');
const store=recurring?storeModule.openStore(policy.storePath):null;
try{
if(recurring){
 const config=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policy.testScopePath),'utf8'));
 if(config.target!==target)throw Error('recurring_target_mismatch');
 if(!store.claimRecurring(policy.scope,config))throw Error('recurring_claim_denied');
}
const results=[],financialEvidence=[];
const childEnv={...process.env};delete childEnv.NODE_TEST_CONTEXT;
delete childEnv.QBE_ORDER_FINANCIAL_RULES;
if(financialRules)childEnv.QBE_ORDER_FINANCIAL_RULES=JSON.stringify(financialRules);
const fixtureTests={financial:['../tests/qbe-financial-browser.test.mjs','chromium'],firefox:['../tests/qbe-financial-browser.test.mjs','firefox'],webkit:['../tests/qbe-financial-browser.test.mjs','webkit'],'payment-fixture':['../tests/qbe-payment-plan.test.mjs','planned payment fixture']};
for(const shard of plan.plan.scheduled){
 if(Object.hasOwn(fixtureTests,shard.id)){
 const [file,pattern]=fixtureTests[shard.id];
 try{
 const {stdout}=await promisify(execFile)(process.execPath,['--test','--test-reporter=tap','--test-name-pattern='+pattern,fileURLToPath(new URL(file,import.meta.url))],{env:{...childEnv,QBE_SHARED_FIXTURE_POLICY:process.env.QBE_LOCAL_POLICY},timeout:shard.estimatedMinutes*60000,maxBuffer:1048576});
 const passed=Number(stdout.match(/^# pass (\d+)\s*$/m)?.[1]||0);
 if(financialPlan&&['financial','firefox','webkit'].includes(shard.id)){
 const lines=stdout.split('\n').filter(line=>/^\s*# QBE_FINANCIAL_EVIDENCE /.test(line));
 if(lines.length!==1)throw Error('missing_financial_evidence');
 const evidence=JSON.parse(lines[0].trimStart().slice('# QBE_FINANCIAL_EVIDENCE '.length).replace(/\\\\/g,'\\'));
 if(evidence.specs.length!==financialPlan.cases.length)throw Error('incomplete_financial_evidence');
 financialEvidence.push(evidence);
 }
 results.push({id:shard.id,status:passed>0?'PASS':'UNVERIFIED',coverage:'synthetic_self_test_only'});
 }catch(error){results.push({id:shard.id,status:'FAILED_OR_BLOCKED',coverage:'synthetic_self_test_only',diagnostic:error.message==='missing_financial_evidence'||error.message==='incomplete_financial_evidence'?error.message:'child_execution_failed',childDiagnostic:error.stdout!=null?String(error.stdout).split('\n').filter(line=>/^\s*(?:not ok |error:|code:|failureType:|expected:|actual:|operator:)/.test(line)).map(line=>line.replace(/https?:\/\/[^\s]+/g,'[url]')).join('\n').slice(0,2000):undefined});}
 continue;
 }
 if(!Object.hasOwn(scripts,shard.id)){results.push({id:shard.id,status:'NOT_IMPLEMENTED'});continue;}

 try{
 const {stdout}=await promisify(execFile)(process.execPath,[fileURLToPath(new URL(scripts[shard.id],import.meta.url))],{env:{...process.env,QA_TARGET_URL:target,QBE_SCREENSHOT_PATH:'',QA_PERF_REQUESTS:'5',QA_PERF_CONCURRENCY:'1'},timeout:shard.estimatedMinutes*60000,maxBuffer:1048576});
 const report=JSON.parse(stdout);
 const status=report.overallStatus??report.status;
 results.push({id:shard.id,status:['PASS','WARN','FAIL'].includes(status)?status:'UNVERIFIED'});
 }catch{results.push({id:shard.id,status:'FAILED_OR_BLOCKED'});}
}
const complete=results.every(r=>r.status==='PASS')&&!plan.plan.partial;
if(recurring)store.completeRecurring(policy.scope,complete?'PASS':'FAIL');
console.log(JSON.stringify({mode:'fixture',scope:policy.scope,liveAuthorized:false,results,uncovered:plan.plan.uncovered,customerCertified:false,financialPlan,financialEvidence,scopeDigest,complete:results.every(r=>r.status==='PASS')&&!plan.plan.partial}));

}finally{store?.close();}
