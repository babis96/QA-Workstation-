import fs from 'node:fs';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
import {createRequire} from 'node:module';
import {verifyFixtureSelectors} from '../lib/qbe-selector-verification.mjs';
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
const policy=JSON.parse(fs.readFileSync(process.env.QBE_LOCAL_POLICY,'utf8'));
const [,,target,sourceRun,revision]=process.argv;
const normalizedTarget=assertFixtureTarget(target).href;
if(typeof revision!=='string'||!/^[a-zA-Z0-9._-]{1,80}$/.test(revision))throw Error('QBE_REVISION_REQUIRED');
if(!sourceRun||sourceRun===policy.scope.runId)throw Error('QBE_NEW_RUN_REQUIRED');
const store=openStore(policy.storePath);
try{
 const previous=store.getOnboardingResult({...policy.scope,runId:sourceRun});
 if(!previous?.selectors)throw Error('QBE_NO_SELECTOR_CANDIDATES');
 const sameRevision=previous.target===normalizedTarget&&previous.revision===revision;
 const candidates=Object.fromEntries(Object.entries(previous.selectors).filter(([field])=>!sameRevision||previous.verification?.[field]?.status!=='unique_visible'));
 const verification={...(sameRevision?previous.verification:{}),...(Object.keys(candidates).length?await verifyFixtureSelectors(target,candidates):{})};
 const exceptions=Object.entries(verification).filter(([,v])=>v.status!=='unique_visible').map(([field,v])=>({code:'selector_'+v.status,field}));
 exceptions.push({code:'functional_review_required'});
 const result={state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,sourceRun,target:normalizedTarget,revision,selectors:previous.selectors,verification,exceptions};
 store.saveOnboardingResult(policy.scope,result);
 console.log(JSON.stringify({verified:Object.keys(verification).length,exceptions:exceptions.length}));
}finally{store.close();}
