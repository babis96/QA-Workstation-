import fs from 'node:fs';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
import {preflight} from './preflight.mjs';
const require=createRequire(import.meta.url);
const {openStore}=require('../lib/qbe-store.cjs');
const {assertPrivatePath}=require('../lib/qbe-private-path.cjs');
const {canonicalScopeDigest}=require('../lib/qbe-delivery.cjs');
import {planOrderFinancialCases} from '../lib/onboarding/order-financial-plan.mjs';
import {buildOnboardingQueue} from '../lib/onboarding/exception-queue.mjs';
import {draftIntakeConfiguration} from '../lib/onboarding/intake-configuration.mjs';
let intakeScopeDigest=null,financialPlan=null;
const {reviewMarketplaceIntake}=require('../lib/qbe-marketplace-intake.cjs');
const dir=assertPrivatePath(process.argv[2]);
const intakePath=process.argv[3];
const intakeData=intakePath?JSON.parse(fs.readFileSync(assertPrivatePath(intakePath),'utf8')):null;
const intake=intakePath?reviewMarketplaceIntake(intakeData):null;
const cfg=JSON.parse(fs.readFileSync(assertPrivatePath(path.join(dir,'sites.json')),'utf8'));
if(cfg.sites?.length!==1)throw Error('QBE_SINGLE_SITE_REQUIRED');
const target=assertFixtureTarget(cfg.sites[0].baseURL);
if(intake?.state==='operator_review_required'){
 const journeys=cfg.sites[0].checkoutScope?.journeys;
 const matches=Array.isArray(journeys)&&journeys.length===1&&new URL(intakeData.stagingUrl).href===target.href&&intakeData.allowedOrigins.includes(target.origin)&&journeys[0].sku===intakeData.sku&&journeys[0].variant===intakeData.variant&&journeys[0].quantity===intakeData.quantity&&journeys[0].currency===intakeData.currency&&String(journeys[0].subtotal)===intakeData.expectedSubtotal;
 if(!matches)throw Error('QBE_INTAKE_SCOPE_MISMATCH');
 const rules=journeys[0].businessRules;
 if(!rules||['taxRule','shippingRule','couponRule','safeStop','testAccountRequired'].some(k=>rules[k]!==intakeData[k]))throw Error('QBE_INTAKE_RULE_MISMATCH');
 if(Boolean(rules.financialRules)!==Boolean(intakeData.financialRules)||rules.financialRules&&canonicalScopeDigest(rules.financialRules)!==canonicalScopeDigest(intakeData.financialRules))throw Error('QBE_FINANCIAL_RULE_MISMATCH');
 if(rules.financialRules){
 const f=rules.financialRules;
 if(f.currency!==intakeData.currency||f.maxQuantity!==intakeData.quantity||f.unitCents*intakeData.quantity!==Math.round(Number(intakeData.expectedSubtotal)*100))throw Error('QBE_FINANCIAL_SCOPE_MISMATCH');
 financialPlan=planOrderFinancialCases(f);
 }
 intakeScopeDigest=canonicalScopeDigest({intake:intakeData,site:cfg.sites[0]});
}
const policy=JSON.parse(fs.readFileSync(assertPrivatePath(process.env.QBE_LOCAL_POLICY),'utf8'));
const draft=intakeData?draftIntakeConfiguration(intakeData,policy.scope):null;
const store=openStore(policy.storePath);
try{
 if(intake?.state==='needs_intake'){
 const record={state:'operator_review_required',intake,preflightPassed:false,discoveryPassed:false,selectors:{},exceptions:[{code:'marketplace_intake_incomplete'}],liveAuthorized:false,executionAuthorized:false};
 record.exceptionQueue=buildOnboardingQueue(record);
 store.saveOnboardingResult(policy.scope,record);
 console.log(JSON.stringify(record));
 }else{
 const result=await preflight(dir,{online:true});
 const exceptions=[];
 if(result.errors.length)exceptions.push({code:'preflight_failed',count:result.errors.length});
 if(result.warnings.length)exceptions.push({code:'preflight_review',count:result.warnings.length});
 let discoveryPassed=false;
 let selectors={};
 if(!result.errors.length){
 try{
 const {stdout}=await promisify(execFile)(process.execPath,[fileURLToPath(new URL('./discover-site.mjs',import.meta.url)),target.href,'--qbe-json'],{timeout:90000,maxBuffer:1048576});
 const report=JSON.parse(stdout);
 if(report.kind!=='qbe-selector-discovery-v1')throw Error('invalid_discovery_report');
 selectors=Object.fromEntries(Object.entries(report.selectors).filter(([k,v])=>['search','product','add','cart','checkout'].includes(k)&&typeof v?.selector==='string'&&v.selector.length<=1000&&v.verification==='candidate_requires_review'));
 if(draft?.configuration){const journey=draft.configuration.sites[0].checkoutScope.journeys[0];journey.selectorCandidates=structuredClone(selectors);journey.selectors={};}
 for(const field of report.missing)exceptions.push({code:'selector_missing',field});
 exceptions.push({code:'selector_review_required'});
 discoveryPassed=true;
 }catch{exceptions.push({code:'selector_discovery_failed'});}
 }
 const record={...(intake?{intake,intakeScopeDigest,draft,...(financialPlan?{financialPlan}:{})}:{}),preflightPassed:result.errors.length===0,discoveryPassed,selectors,exceptions,state:'operator_review_required',liveAuthorized:false,executionAuthorized:false};
 record.exceptionQueue=buildOnboardingQueue(record);
 store.saveOnboardingResult(policy.scope,record);
 console.log(JSON.stringify(record));
 }
}finally{store.close();}
