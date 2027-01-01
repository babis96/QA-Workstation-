import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { readPrivateBytes,writeNewPrivateFile } from '../lib/universal-qa/private-files.mjs';
import { checkPrivateSnapshots } from '../lib/universal-qa/data-check.mjs';

try{
  const {values}=parseArgs({options:{config:{type:'string'},output:{type:'string'}}});
  if(!values.config)throw Error('UQA_DATA_CHECK_CONFIG');
  const input=JSON.parse(readPrivateBytes(resolve(values.config),65536).toString('utf8'));
  const result=checkPrivateSnapshots(input),out=JSON.stringify(result,null,2)+'\n';
  if(values.output)writeNewPrivateFile(resolve(values.output),out);
  process.stdout.write(out);process.exitCode=result.status==='PASS'?0:result.status==='FAIL'?1:2;
}catch(error){
  console.error(/^UQA_[A-Z0-9_]+$/.test(error.message)?error.message:'UQA_DATA_CHECK_FAILED');
  process.exitCode=2;
}
