import { parseArgs } from 'node:util';
import { join,resolve } from 'node:path';
import { createKeyFile,loadKey,issueToken,roles } from '../lib/universal-qa/auth.mjs';
import { privateFile,readPrivateBytes,writeNewPrivateFile } from '../lib/universal-qa/private-files.mjs';
import { restAuthorization } from '../lib/universal-qa/rest-authorization.mjs';
import { openWorkspaceStore } from '../lib/universal-qa/workspace-store.mjs';
import { startWorkspaceServer } from '../lib/universal-qa/workspace-server.mjs';

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  state:{type:'string'},tenant:{type:'string'},project:{type:'string'},subject:{type:'string'},
  role:{type:'string'},file:{type:'string'},ttl:{type:'string'},port:{type:'string'},'fixture-port':{type:'string'},
  origin:{type:'string'},path:{type:'string',multiple:true},grant:{type:'string'},build:{type:'string'},
  approver:{type:'string'},reference:{type:'string'},'approved-at':{type:'string'},'free-verified':{type:'boolean'},
  'credential-file':{type:'string'},'max-requests':{type:'string'},'max-bytes':{type:'string'},timeout:{type:'string'}
}});
const command=positionals[0],dir=values.state&&resolve(values.state);
const nativeId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
function fail(){throw Error('Usage: uqa-workspace.mjs init|issue|prepare-rest|prepare-web|authorize-rest|authorize-web|serve --state /private/path [options]');}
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
  }else if(['prepare-rest','prepare-web'].includes(command)){
    if(!nativeId(values.tenant)||!nativeId(values.project)||!values.file||!values.origin||!values.path?.length||
      !values.grant||!values.build||!values.approver||!values.reference||!values['approved-at']||!values['free-verified'])fail();
    const now=Date.now(),ttl=values.ttl===undefined?3600000:Number(values.ttl);
    if(!Number.isSafeInteger(ttl)||ttl<1000||ttl>30*86400000)throw Error('UQA_REST_SCOPE');
    const input={purpose:command==='prepare-web'?'web-source':'api',grant:{id:values.grant,tenant:values.tenant,project:values.project,build:values.build,
      origin:values.origin,paths:values.path,actions:['read'],environment:'staging',revision:1,expiresAt:now+ttl,
      revoked:false,costCents:0},approval:{approver:values.approver,reference:values.reference,approvedAt:Number(values['approved-at'])},
      limits:{maxRequests:Number(values['max-requests']??10),maxBytes:Number(values['max-bytes']??1000000),
        timeoutMs:Number(values.timeout??10000)},credentialFile:values['credential-file']?resolve(values['credential-file']):null,
      freeVerified:true};
    restAuthorization(input,{tenant:values.tenant,project:values.project},now);
    writeNewPrivateFile(resolve(values.file),JSON.stringify(input,null,2)+'\n');
    console.log('Private staging authorization prepared. Review it before registering.');
  }else if(['authorize-rest','authorize-web'].includes(command)){
    if(!nativeId(values.tenant)||!nativeId(values.project)||!values.subject||!values.file)fail();
    const key=loadKey(keyFile),input=JSON.parse(readPrivateBytes(resolve(values.file),65536).toString('utf8'));
    if((input.purpose??'api')!==(command==='authorize-web'?'web-source':'api'))throw Error('UQA_REST_SCOPE');
    const token=issueToken(key,{tenant:values.tenant,project:values.project,subject:values.subject,role:'owner',ttlMs:60000});
    const store=openWorkspaceStore({file:join(dir,'workspace.sqlite'),key});
    try{const a=store.registerRestGrant(token,input);console.log('Registered staging grant '+a.grant.id);}
    finally{store.close();}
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
