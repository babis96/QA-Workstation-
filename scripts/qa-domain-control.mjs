#!/usr/bin/env node
import path from 'node:path';
import privatePath from '../lib/qbe-private-path.cjs';
import control from '../lib/qbe-domain-control.cjs';
import {requirePrivateOutputDirectory} from '../lib/legacy-private-output.mjs';
import {publishPrivateBytes} from '../lib/private-export-transaction.mjs';

// Run on the trusted verifier host. The request, signing key and output are
// private files outside a Git worktree. Only the TXT token is shared with the
// domain operator. This command never modifies DNS.
try{
 const [mode,...args]=process.argv.slice(2);
 if(!['issue','verify'].includes(mode)||args.length%2)throw Error();
 const opts={};
 for(let i=0;i<args.length;i+=2){
  if(!['--request','--key','--challenge','--out','--ttl-ms'].includes(args[i])||opts[args[i]])throw Error();
  opts[args[i]]=args[i+1];
 }
 if(!opts['--request']||!opts['--key']||!opts['--out']||
  (mode==='verify'?!opts['--challenge']||opts['--ttl-ms']:opts['--challenge']))throw Error();
 const request=privatePath.readPrivateTrustJson(opts['--request']);
 const key=privatePath.readPrivateTrustJson(opts['--key']);
 const out=privatePath.assertPrivatePath(opts['--out']);
 const root=requirePrivateOutputDirectory(path.dirname(out),{root:path.dirname(out)});
 const {scope,draft}=request,{signerId,privateKey}=key;
 let result;
 if(mode==='issue'){
  const ttlMs=opts['--ttl-ms']===undefined?undefined:Number(opts['--ttl-ms']);
  result=control.issueDomainChallenge({scope,draft,signerId,privateKey,ttlMs});
 }else{
  const challenge=privatePath.readPrivateTrustJson(opts['--challenge']);
  const verified=await control.verifyDomainChallenge({scope,draft,signerId,privateKey,challenge});
  result={domainProof:verified.domainProof,domainSource:verified.domainSource.toString('base64')};
 }
 publishPrivateBytes(root,path.basename(out),Buffer.from(JSON.stringify(result,null,2)+'\n'));
 console.log(mode==='issue'?'DOMAIN_CHALLENGE_CREATED':'DOMAIN_PROOF_CREATED');
}catch{console.error('DOMAIN_CONTROL_FAILED');process.exitCode=2;}
