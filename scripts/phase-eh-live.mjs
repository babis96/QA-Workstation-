import fs from 'node:fs';
import {randomBytes,randomUUID} from 'node:crypto';
import {createFixtureLiveServer} from '../lib/fixture-live-server.mjs';
import {createFixtureRestartSupervisor,fixtureRestartScript,requireFixtureRestart,validateFixtureRestartPair} from '../lib/fixture-live-restart.mjs';
import {assertFixtureOrderAuthorized,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import {fixtureViewports} from '../lib/fixture-viewports.mjs';
import storeModule from '../lib/qbe-store.cjs';
import localPolicy from '../lib/qbe-local-policy.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
const [mode,configArg,extraArg,policyArg,...rest]=process.argv.slice(2);
const restarting=mode==='--restart',running=mode==='--run'||restarting;
if(!['--run','--watch','--restart'].includes(mode)||!configArg||rest.length||
 (restarting&&(!extraArg||policyArg))||(!restarting&&!!extraArg!==!!policyArg))
 throw Error('Usage: phase-eh-live.mjs --run|--watch PRIVATE_CONFIG [PRIVATE_RESTART_CONFIG PRIVATE_RESTART_POLICY]');
function readConfig(arg){
 const file=privatePath.assertPrivatePath(arg),bytes=fs.readFileSync(file);
 if(bytes.length>65536)throw Error('FIXTURE_CONFIG_TOO_LARGE');
 return {file,value:JSON.parse(bytes.toString('utf8'))};
}
const current=readConfig(configArg),config=current.value;
const previous=restarting?readConfig(extraArg):null;
const next=!restarting&&extraArg?readConfig(extraArg):null;
const nextPolicy=next?privatePath.assertPrivatePath(policyArg):null;
if(next)validateFixtureRestartPair(config,next.value);
if(mode==='--run'&&config.restartOf)throw Error('FIXTURE_RESTART_MODE_REQUIRED');
const policy=localPolicy.readPolicySnapshot().policy,store=storeModule.openStore(policy.storePath);
localPolicy.bindFixturePolicy(config.scope,store);
const token=randomBytes(32).toString('hex'),owner=randomUUID();
let supervisor=null,execution=Promise.resolve(),shuttingDown=false;
if(next)supervisor=createFixtureRestartSupervisor({script:fixtureRestartScript(import.meta.url),
 previousPath:current.file,nextPath:next.file,policyPath:nextPolicy});
const server=createFixtureLiveServer({store,scope:config.scope,token,onRestart:supervisor?()=>supervisor.start():null});
if(running){
 // The fresh run must have its own approval before any old grant is revoked.
 if(restarting)requireFixtureRestart(store,previous.value,config);
 const digest=assertFixtureOrderAuthorized({...config,store});
 if(restarting)store.revokeFixtureExecution(previous.value.scope);
 const total=config.cases.length*3*fixtureViewports(config.viewports).length;
 store.beginFixtureProgress(config.scope,total,owner,digest);
}
server.listen(0,'127.0.0.1',()=>{
 console.log('Local QA session: http://127.0.0.1:'+server.address().port+'/#token='+token);
 if(running){
  execution=executeFixtureOrder({store,target:config.target,scope:config.scope,permission:config.permission,cases:config.cases,
   viewports:config.viewports,executablePaths:process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{},
   onProgress:event=>store.appendFixtureProgress(config.scope,owner,event)})
   .then(({audit})=>store.finishFixtureProgress(config.scope,owner,audit.complete?'completed':'completed_with_gaps'))
   .catch(error=>{
    const reason=/^[A-Z_]{1,64}$/.test(error?.message||'')?error.message:'EXECUTION_FAILED';
    store.finishFixtureProgress(config.scope,owner,'failed',reason);console.error(reason);
   });
 }
});
server.once('error',error=>{
 if(running){try{store.finishFixtureProgress(config.scope,owner,'failed','SERVER_FAILED');}catch{}}
 console.error('LOCAL_SERVER_FAILED');store.close();process.exitCode=1;
});
async function shutdown(){
 if(shuttingDown)return;shuttingDown=true;
 if(running){try{store.stopFixtureProgress(config.scope);}catch{}}
 await supervisor?.close();await execution;
 server.close(()=>{store.close();process.exit(0);});server.closeAllConnections();
}
process.once('SIGINT',shutdown);process.once('SIGTERM',shutdown);
