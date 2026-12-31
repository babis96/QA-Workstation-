import fs from 'node:fs';
import {createInterface} from 'node:readline/promises';
import {stdin,stdout} from 'node:process';
import privatePath from '../lib/qbe-private-path.cjs';
import intake from '../lib/qbe-intake.cjs';
import staging from '../lib/qbe-authorized-staging.cjs';
import {readPrivateJson,writePrivateJson} from '../lib/private-record-store.mjs';

try{
 const [request,keyFile,output,...extra]=process.argv.slice(2);
 if(!request||!keyFile||!output||extra.length||!stdin.isTTY||!stdout.isTTY)
  throw Error('STAGING_INTERACTIVE_APPROVAL_REQUIRED');
 for(const p of [request,keyFile,output])privatePath.assertPrivatePath(p);
 if(fs.existsSync(output))throw Error('STAGING_OUTPUT_EXISTS');
 const r=readPrivateJson(request,65536),key=readPrivateJson(keyFile,65536);
 const draft=intake.draftIntake(r.bundle?.intake,r.bundle?.revision);
 console.log(JSON.stringify({scope:r.bundle?.scope,domain:draft.domain,urls:draft.urls,
  limits:r.limits,ttlMs:r.ttlMs,draftDigest:draft.digest},null,2));
 const rl=createInterface({input:stdin,output:stdout});
 let answer;
 try{answer=await rl.question('Approve this exact staging scope. Type APPROVE '+draft.digest+' ');}
 finally{rl.close();}
 if(answer!=='APPROVE '+draft.digest)throw Error('STAGING_APPROVAL_DECLINED');
 const bundle=staging.issueAuthorizedStagingGrant(r.bundle,{actorId:key.signerId,privateKey:key.privateKey,
  limits:r.limits,ttlMs:r.ttlMs});
 writePrivateJson(output,bundle,65536);
 console.log('Staging grant written to the private output.');
}catch(error){
 console.error(/^STAGING_[A-Z_]+$/.test(error.message)?error.message:'STAGING_REVIEW_REQUIRED');
 process.exitCode=2;
}
