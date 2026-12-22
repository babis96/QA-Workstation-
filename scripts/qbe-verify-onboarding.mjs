import fs from 'node:fs';
import {createRequire} from 'node:module';
import {verifyFixtureSelectors} from '../lib/qbe-selector-verification.mjs';
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
const policy=JSON.parse(fs.readFileSync(process.env.QBE_LOCAL_POLICY,'utf8'));
const [,,target,sourceRun]=process.argv;
if(!sourceRun||sourceRun===policy.scope.runId)throw Error('QBE_NEW_RUN_REQUIRED');
const store=openStore(policy.storePath);
try{
 const previous=store.getOnboardingResult({...policy.scope,runId:sourceRun});
 if(!previous?.selectors)throw Error('QBE_NO_SELECTOR_CANDIDATES');
 const candidates=Object.fromEntries(Object.entries(previous.selectors).filter(([field])=>previous.verification?.[field]?.status!=='unique_visible'));
 const verification={...previous.verification,...(Object.keys(candidates).length?await verifyFixtureSelectors(target,candidates):{})};
 const exceptions=Object.entries(verification).filter(([,v])=>v.status!=='unique_visible').map(([field,v])=>({code:'selector_'+v.status,field}));
 exceptions.push({code:'functional_review_required'});
 const result={state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,sourceRun,selectors:previous.selectors,verification,exceptions};
 store.saveOnboardingResult(policy.scope,result);
 console.log(JSON.stringify({verified:Object.keys(verification).length,exceptions:exceptions.length}));
}finally{store.close();}
