import fs from 'node:fs';
import {randomBytes,randomUUID} from 'node:crypto';
import {createFixtureLiveServer} from '../lib/fixture-live-server.mjs';
import {assertFixtureOrderAuthorized,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import {fixtureViewports} from '../lib/fixture-viewports.mjs';
import storeModule from '../lib/qbe-store.cjs';
import localPolicy from '../lib/qbe-local-policy.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
const [mode,configPath]=process.argv.slice(2);
if(!['--run','--watch'].includes(mode)||!configPath)throw Error('Usage: phase-eh-live.mjs --run|--watch PRIVATE_CONFIG');
const config=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(configPath),'utf8'));
const policy=localPolicy.readPolicySnapshot().policy,store=storeModule.openStore(policy.storePath);
localPolicy.bindFixturePolicy(config.scope,store);
const token=randomBytes(32).toString('hex'),owner=randomUUID();
const server=createFixtureLiveServer({store,scope:config.scope,token});
let execution=Promise.resolve(),shuttingDown=false;
if(mode==='--run'){
 const digest=assertFixtureOrderAuthorized({...config,store});
 const total=config.cases.length*3*fixtureViewports(config.viewports).length;
 store.beginFixtureProgress(config.scope,total,owner,digest);
}
server.listen(0,'127.0.0.1',()=>{
 console.log('Τοπική οθόνη: http://127.0.0.1:'+server.address().port+'/#token='+token);
 if(mode==='--run'){
  execution=executeFixtureOrder({store,target:config.target,scope:config.scope,permission:config.permission,cases:config.cases,
   viewports:config.viewports,executablePaths:process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{},
   onProgress:event=>store.appendFixtureProgress(config.scope,owner,event)})
   .then(({audit})=>store.finishFixtureProgress(config.scope,owner,audit.complete?'completed':'completed_with_gaps'))
   .catch(error=>{
    const reason=/^[A-Z_]{1,64}$/.test(error?.message||'')?error.message:'EXECUTION_FAILED';
    store.finishFixtureProgress(config.scope,owner,'failed',reason);
    console.error(reason);
   });
 }
});
async function shutdown(){
 if(shuttingDown)return;
 shuttingDown=true;
 if(mode==='--run'){try{store.stopFixtureProgress(config.scope);}catch{}}
 await execution;
 server.close(()=>{store.close();process.exit(0);});
 server.closeAllConnections();
}
process.once('SIGINT',shutdown);process.once('SIGTERM',shutdown);
