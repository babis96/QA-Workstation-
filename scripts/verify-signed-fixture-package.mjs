import fs from 'node:fs';
import path from 'node:path';
import {createPublicKey} from 'node:crypto';
import {readPrivateJson} from '../lib/private-record-store.mjs';
import {requirePrivateOutputDirectory} from '../lib/legacy-private-output.mjs';
import {verifySignedFixturePackage} from '../lib/signed-fixture-package.mjs';

function main(args){
 const flags=new Map();
 for(let i=0;i<args.length;i+=2){
  if(!['--package','--scope','--digest','--trust','--max-age-ms'].includes(args[i])||
   flags.has(args[i])||typeof args[i+1]!=='string')throw Error('SIGNED_ARGUMENTS_REQUIRED');
  flags.set(args[i],args[i+1]);
 }
 if(flags.size!==5)throw Error('SIGNED_ARGUMENTS_REQUIRED');
 const directory=flags.get('--package'),trustFile=flags.get('--trust');
 if(!path.isAbsolute(directory)||!path.isAbsolute(trustFile))throw Error('SIGNED_ARGUMENTS_REQUIRED');
 requirePrivateOutputDirectory(path.dirname(trustFile),{root:path.dirname(trustFile)});
 const stat=fs.lstatSync(trustFile);
 if(!stat.isFile()||(stat.mode&0o077)!==0||(typeof process.getuid==='function'&&stat.uid!==process.getuid()))
  throw Error('SIGNED_TRUST_FILE_INVALID');
 const config=readPrivateJson(trustFile,65536),parts=flags.get('--scope').split('/');
 if(parts.length!==3||!config||Object.keys(config).sort().join(',')!=='signers,tenantId,version'||
  config.version!==1||!config.signers||typeof config.signers!=='object'||Array.isArray(config.signers))
  throw Error('SIGNED_TRUST_FILE_INVALID');
 const keys=Object.entries(config.signers);
 if(!keys.length||keys.length>20)throw Error('SIGNED_TRUST_FILE_INVALID');
 const trustedKeys=new Map();
 for(const [id,pem] of keys){
  if(!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id)||typeof pem!=='string'||
   !pem.startsWith('-----BEGIN PUBLIC KEY-----'))throw Error('SIGNED_TRUST_FILE_INVALID');
  const key=createPublicKey(pem);
  if(key.asymmetricKeyType!=='ed25519')throw Error('SIGNED_TRUST_FILE_INVALID');
  trustedKeys.set(id,key);
 }
 const age=flags.get('--max-age-ms');
 if(!/^\d+$/.test(age))throw Error('SIGNED_ARGUMENTS_REQUIRED');
 return verifySignedFixturePackage(directory,{expectedScope:{tenantId:parts[0],orderId:parts[1],runId:parts[2]},
  expectedPackageDigest:flags.get('--digest'),evidenceTrust:{tenantId:config.tenantId,trustedKeys,maxAgeMs:Number(age)}});
}
try{console.log(JSON.stringify(main(process.argv.slice(2))));}
catch(error){console.error('Signed package verification failed:',/^SIGNED_[A-Z_]+$|^EVIDENCE_[A-Z_]+$/.test(error.message||'')?error.message:'REVIEW_REQUIRED');process.exitCode=2;}
