import fs from 'node:fs';
import path from 'node:path';
import {generateKeyPairSync,createPublicKey} from 'node:crypto';
import {createRequire} from 'node:module';
import {privateRoot,openOnboarding,random,email} from '../lib/customer-onboarding.mjs';
import {createOnboardingServer} from '../lib/onboarding-http.mjs';
import {startJobs} from '../lib/onboarding-jobs.mjs';
const require=createRequire(import.meta.url);
const {readPrivateTrustJson,assertPrivatePath}=require('../lib/qbe-private-path.cjs');
function originOf(raw){
 let u;try{u=new URL(raw);}catch{throw Error('INVALID_ORIGIN');}
 const loop=['127.0.0.1','localhost'].includes(u.hostname);
 if(u.username||u.password||u.pathname!=='/'||u.search||u.hash||
  !(u.protocol==='https:'||u.protocol==='http:'&&loop))throw Error('INVALID_ORIGIN');
 return u.origin;
}
function transportCheck(t,origin){
 if(t==='spool'){
  if(!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin))throw Error('SPOOL_LOCAL_ONLY');
 }else{
  if(!t||!path.isAbsolute(t))throw Error('ABSOLUTE_MAIL_TRANSPORT_REQUIRED');
  fs.accessSync(t,fs.constants.X_OK);
 }
}
function init(file,origin,from,transport){
 file=assertPrivatePath(file);privateRoot(path.dirname(file));origin=originOf(origin);from=email(from);
 transportCheck(transport,origin);
 const {privateKey}=generateKeyPairSync('ed25519');
 const config={version:1,origin,mailFrom:from,transport,operatorToken:random(),
  signer:{id:'qa-domain-service',privateKey:privateKey.export({type:'pkcs8',format:'pem'})}};
 const fd=fs.openSync(file,'wx',0o600);
 try{fs.writeFileSync(fd,JSON.stringify(config,null,2)+'\n');fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 console.log('Private configuration created at '+file);
}
function configAt(file){
 if(!file||!path.isAbsolute(file))throw Error('ABSOLUTE_CONFIG_REQUIRED');
 const c=readPrivateTrustJson(file);
 if(c.version!==1||typeof c.operatorToken!=='string'||!/^[a-f0-9]{64}$/.test(c.operatorToken)||
  c.signer?.id!=='qa-domain-service')throw Error('INVALID_CONFIG');
 c.origin=originOf(c.origin);c.mailFrom=email(c.mailFrom);
 if(!c.signer.privateKey)throw Error('INVALID_CONFIG');
 transportCheck(c.transport,c.origin);
 c.dataDir=privateRoot(path.dirname(file));c.mailReady=true;c.trustLoopbackProxy=process.env.QA_ONBOARDING_TRUST_PROXY==='loopback';return c;
}
const [command,file,...args]=process.argv.slice(2);
try{
 if(command==='init'){
  if(args.length!==3||!file||!path.isAbsolute(file))throw Error('USAGE_INIT');
  init(file,...args);
 }else if(command==='operator-token'){
  console.log(configAt(file).operatorToken);
 }else if(command==='public-key'){
  const c=configAt(file),key=createPublicKey(c.signer.privateKey);
  console.log(JSON.stringify({id:c.signer.id,role:'domain-verifier',
   publicKey:key.export({type:'spki',format:'pem'})},null,2));
 }else if(command==='serve'){
  const c=configAt(file),store=openOnboarding(c.dataDir,{origin:c.origin});
  const server=createOnboardingServer({config:c,store,signer:c.signer});
  const jobs=startJobs({store,signer:c.signer,config:c});
  const port=Number(process.env.QA_ONBOARDING_PORT||new URL(c.origin).port||8080);
  const host=process.env.QA_ONBOARDING_BIND||'127.0.0.1';
  if(!Number.isInteger(port)||port<1||port>65535)throw Error('INVALID_PORT');
  server.listen(port,host,()=>console.log('Onboarding listening on '+host+':'+port+'; public origin '+c.origin));
  let closing=false;
  const close=()=>{if(closing)return;closing=true;jobs.stop();server.close(()=>{store.close();process.exit(0);});};
  process.on('SIGTERM',close);process.on('SIGINT',close);
  server.on('error',()=>{jobs.stop();store.close();console.error('LISTEN_FAILED');process.exitCode=1;});
 }else throw Error('USAGE');
}catch(e){
 console.error(/^[A-Z][A-Z0-9_]+$/.test(e.message)?e.message:'CONFIGURATION_FAILED');
 console.error('Usage: node scripts/onboarding.mjs init /private/config.json ORIGIN FROM SENDMAIL_OR_SPOOL');
 console.error('       node scripts/onboarding.mjs serve|operator-token|public-key /private/config.json');
 process.exitCode=1;
}

