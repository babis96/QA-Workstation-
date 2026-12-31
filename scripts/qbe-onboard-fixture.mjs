import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
import {preflight} from './preflight.mjs';
import {discoverOnboardingCandidates} from '../lib/qbe-onboarding-discovery.mjs';
import localPolicy from '../lib/qbe-local-policy.cjs';
const require=createRequire(import.meta.url);
const {openStore}=require('../lib/qbe-store.cjs');
const {assertPrivatePath}=require('../lib/qbe-private-path.cjs');
const dir=assertPrivatePath(process.argv[2]);
const cfg=JSON.parse(fs.readFileSync(path.join(dir,'sites.json'),'utf8'));
if(cfg.sites?.length!==1)throw Error('QBE_SINGLE_SITE_REQUIRED');
const target=assertFixtureTarget(cfg.sites[0].baseURL);
const {policy}=localPolicy.readPolicySnapshot();
const store=openStore(policy.storePath);
try{
 const result=await preflight(dir,{online:true});
 const exceptions=[];
 if(result.errors.length)exceptions.push({code:'preflight_failed',count:result.errors.length});
 if(result.warnings.length)exceptions.push({code:'preflight_review',count:result.warnings.length});
 let discoveryPassed=false;
 let selectors={};
 if(!result.errors.length){
 try{
 const report=await discoverOnboardingCandidates(target.href);
 if(report.kind!=='qbe-selector-discovery-v1')throw Error('invalid_discovery_report');
 selectors=report.selectors;
 for(const field of report.missing)exceptions.push({code:'selector_missing',field});
 exceptions.push({code:'selector_review_required'});
 discoveryPassed=true;
 }catch{exceptions.push({code:'selector_discovery_failed'});}
 }
 const record={preflightPassed:result.errors.length===0,discoveryPassed,selectors,exceptions,state:'operator_review_required',liveAuthorized:false,executionAuthorized:false};
 store.saveOnboardingResult(policy.scope,record);
 console.log(JSON.stringify(record));
}finally{store.close();}
