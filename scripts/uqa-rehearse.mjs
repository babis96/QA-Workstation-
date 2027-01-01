#!/usr/bin/env node
import { resolve } from 'node:path';
import { runLocalRehearsal } from '../lib/universal-qa/rehearsal.mjs';
import { writeNewPrivateFile } from '../lib/universal-qa/private-files.mjs';

const args=process.argv.slice(2);let mode='full',output;
try{
  while(args.length){
    const arg=args.shift();
    if(arg==='--mode'&&args.length)mode=args.shift();
    else if(arg==='--output'&&args.length)output=resolve(args.shift());
    else throw Error('UQA_REHEARSAL_ARGUMENT');
  }
  const receipt=await runLocalRehearsal({mode});
  const json=JSON.stringify(receipt,null,2)+'\n';
  if(output)writeNewPrivateFile(output,json);
  process.stdout.write(json);process.exitCode=receipt.status==='PASS'?0:2;
}catch(e){process.stderr.write((/^UQA_[A-Z0-9_]+$/.test(e?.message||'')?e.message:'UQA_REHEARSAL_FAILED')+'\n');process.exitCode=2;}
