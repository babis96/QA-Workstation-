import { parentPort,workerData } from 'node:worker_threads';
import { randomUUID,createHash } from 'node:crypto';
import { join } from 'node:path';
import { unlinkSync } from 'node:fs';
import { writeNewPrivateFile } from './private-files.mjs';
import { loadKey } from './auth.mjs';
import { openWorkspaceStore } from './workspace-store.mjs';
import { executeWorkspaceRun,executeAuthorizedWorkspaceRun } from './workspace-runner.mjs';

// This worker has its own environment, so native policy bindings cannot race.
const {stateDir,keyFile,workspaceFile,schedulerFile,identity,token,id,revision,driver,fixtureOrigin}=workerData;
let store,browser,browsers,policyFile;
try{
  if(['authorized-rest','authorized-web','authorized-discovery'].includes(driver)){
    if(driver==='authorized-web'){
      const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
      browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,
        args:process.env.UQA_CHROMIUM_NO_SANDBOX==='1'?['--no-sandbox']:[]});
    }
    store=openWorkspaceStore({file:workspaceFile,key:loadKey(keyFile)});
    const run=await executeAuthorizedWorkspaceRun({store,token,id,revision,driver,browser});
    parentPort.postMessage({state:run.state,revision:run.revision});
  }else{
  const policy={scope:{tenantId:identity.tenant,orderId:identity.project,runId:id},targetOrigin:fixtureOrigin,
    storePath:schedulerFile,request:{requests:200,bytes:5000000,pages:20,durationMs:60000,costCents:0,freeVerified:true},
    limits:{requests:1000000,bytes:20000000000,active:2}};
  const bytes=JSON.stringify(policy);
  policyFile=join(stateDir,'policy-'+randomUUID()+'.json');writeNewPrivateFile(policyFile,bytes);
  process.env.QBE_LOCAL_POLICY=policyFile;
  const policyDigest=createHash('sha256').update(bytes).digest('hex');
  store=openWorkspaceStore({file:workspaceFile,key:loadKey(keyFile)});
  if(['web','quality','forms','studio','responsive'].includes(driver)){
    const matrix=store.executionMatrix(token,id,revision);
    browsers={};
    let pw;try{pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');}catch{}
    for(const engine of matrix){
      try{
        if(!pw?.[engine])throw Error('UQA_BROWSER_UNAVAILABLE');
        browsers[engine]=await pw[engine].launch(engine==='chromium'?
          {executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']}:{});
      }catch{browsers[engine]=null;}
    }
  }
  const run=await executeWorkspaceRun({store,token,id,revision,driver,policyDigest,browser,browsers});
  parentPort.postMessage({state:run.state,revision:run.revision});
  }
}catch(error){
  if(store)try{store.rejectQueued(token,id,revision);}catch{}
  parentPort.postMessage({error:/^UQA_[A-Z0-9_]+$/.test(error.message)?error.message:'UQA_WORKER_FAILED'});
}finally{
  await browser?.close().catch(()=>{});
  for(const b of Object.values(browsers||{}))await b?.close().catch(()=>{});
  store?.close();
  if(policyFile)try{unlinkSync(policyFile);}catch{}
}
