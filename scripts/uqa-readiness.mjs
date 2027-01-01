#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { resolve } from 'node:path';
import { readPrivateBytes,writeNewPrivateFile } from '../lib/universal-qa/private-files.mjs';
import { evaluateLocalReadiness } from '../lib/universal-qa/local-readiness.mjs';
try{
  const {values}=parseArgs({options:{receipt:{type:'string'},scope:{type:'string'},
    package:{type:'string'},output:{type:'string'}}});
  if(!values.receipt)throw Error('UQA_READINESS_ARGUMENT');
  const read=p=>JSON.parse(readPrivateBytes(resolve(p),1048576).toString('utf8'));
  const r=evaluateLocalReadiness(read(values.receipt),{scope:values.scope||'full',
    packageReceipt:values.package?read(values.package):null});
  const out=JSON.stringify(r,null,2)+'\n';
  if(values.output)writeNewPrivateFile(resolve(values.output),out);
  process.stdout.write(out);process.exitCode=r.status==='READY'?0:2;
}catch(e){
  console.error(/^UQA_[A-Z0-9_]+$/.test(e?.message||'')?e.message:'UQA_READINESS_FAILED');process.exitCode=2;
}
