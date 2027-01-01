#!/usr/bin/env node
// Provision only on the private operator host. Secret entries are read from stdin.
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import store from '../lib/staging-secret-store.cjs';
import {readProtectedPrivateBytes,writePrivateBytes} from '../lib/private-record-store.mjs';

let key,raw;
try{
 const [command,...args]=process.argv.slice(2);
 const absolute=p=>typeof p==='string'&&path.isAbsolute(p);
 if(command==='keygen'&&args.length===2&&args[0]==='--out'&&absolute(args[1])){
  key=randomBytes(32);writePrivateBytes(args[1],key,32);
 }else if(command==='seal'&&args.length===4&&args[0]==='--key'&&args[2]==='--out'&&
  absolute(args[1])&&absolute(args[3])&&path.resolve(args[1])!==path.resolve(args[3])){
  key=readProtectedPrivateBytes(args[1],32);
  const chunks=[];let size=0;
  for await(const chunk of process.stdin){size+=chunk.length;if(size>600000)throw Error();chunks.push(chunk);}
  raw=Buffer.concat(chunks);for(const chunk of chunks)chunk.fill(0);
  const envelope=store.sealStagingSecretStore(JSON.parse(raw.toString('utf8')),key);
  writePrivateBytes(args[3],Buffer.from(JSON.stringify(envelope)),1000000);
 }else throw Error();
 console.log('STAGING_SECRET_STORE_WRITTEN');
}catch{console.error('STAGING_SECRET_STORE_REJECTED');process.exitCode=2;}
finally{key?.fill(0);raw?.fill(0);}
