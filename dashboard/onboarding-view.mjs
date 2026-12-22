import fs from 'node:fs';
import storeModule from '../lib/qbe-store.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
export function readOperatorQueue(policyPath){
 const policy=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policyPath),'utf8'));
 const store=storeModule.openStore(policy.storePath);
 try{
 const record=store.getOnboardingResult(policy.scope);
 if(!record)return null;
 return {exceptionQueue:record.exceptionQueue??[],draft:{scopeDigest:record.draft?.scopeDigest??null},executionAuthorized:false,liveAuthorized:false};
 }finally{store.close();}
}
