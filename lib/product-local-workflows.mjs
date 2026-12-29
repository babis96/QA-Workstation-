import {draftOnboarding} from './competitive-onboarding.mjs';
import {analyzeLocalFindings} from './product-report-analysis.mjs';
import {coverageLedger} from './competitive-coverage.mjs';
// This entry point consumes local observations only. It never starts a browser or approves work.
export function reviewLocalProduct(scope,input){
 if(!input||typeof input!=='object'||Array.isArray(input)||
  Object.keys(input).some(k=>!['onboarding','findings','requirements','coverage','locale'].includes(k)))
  throw Error('LOCAL_REVIEW_INVALID');
 const onboarding=input.onboarding?draftOnboarding(input.onboarding,scope):null;
 const report=analyzeLocalFindings(scope,input.findings??[],{locale:input.locale??'en'});
 const coverage=coverageLedger(input.requirements??[],input.coverage??[]);
 return {scope:{tenantId:scope.tenantId,orderId:scope.orderId},onboarding,report,coverage,
  executionAuthorized:false,independentlyCertified:false};
}
