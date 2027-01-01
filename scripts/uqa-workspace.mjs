import { parseArgs } from 'node:util';
import { join,resolve } from 'node:path';
import { createKeyFile,loadKey,issueToken,roles } from '../lib/universal-qa/auth.mjs';
import { privateFile } from '../lib/universal-qa/private-files.mjs';
import { startWorkspaceServer } from '../lib/universal-qa/workspace-server.mjs';

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  state:{type:'string'},tenant:{type:'string'},project:{type:'string'},subject:{type:'string'},
  role:{type:'string'},ttl:{type:'string'},port:{type:'string'},'fixture-port':{type:'string'}
}});
const command=positionals[0],dir=values.state&&resolve(values.state);
const nativeId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
function fail(){throw Error('Usage: uqa-workspace.mjs init|issue|serve --state /private/path [options]');}
try{
  if(!dir||positionals.length!==1)fail();
  const keyFile=join(dir,'key.bin');
  if(command==='init'){
    privateFile(keyFile,{createParent:true});createKeyFile(keyFile);
    console.log('Private workspace key created.');
  }else if(command==='issue'){
    if(!nativeId(values.tenant)||!nativeId(values.project)||!values.subject||!roles.includes(values.role))fail();
    const ttlMs=values.ttl===undefined?3600000:Number(values.ttl);
    // Token is printed only on explicit issuance. Treat stdout as a secret.
    console.log(issueToken(loadKey(keyFile),{tenant:values.tenant,project:values.project,
      subject:values.subject,role:values.role,ttlMs}));
  }else if(command==='serve'){
    const app=await startWorkspaceServer({stateDir:dir,port:values.port===undefined?4177:Number(values.port),
      fixturePort:values['fixture-port']===undefined?4178:Number(values['fixture-port'])});
    console.log('Local QA workspace: '+app.url);
    console.log('Synthetic fixture: '+app.fixtureOrigin);
    let closing=false;
    for(const sig of ['SIGINT','SIGTERM'])process.once(sig,async()=>{
      if(closing)return;closing=true;await app.close();process.exitCode=0;
    });
  }else fail();
}catch(error){
  console.error(/^UQA_[A-Z0-9_]+$/.test(error.message)?error.message:error.message?.startsWith('Usage:')?error.message:'UQA_COMMAND_FAILED');
  process.exitCode=1;
}
