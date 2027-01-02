import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { readPrivateBytes,writeNewPrivateFile } from '../lib/universal-qa/private-files.mjs';
import { checkEngineSnapshots } from '../lib/universal-qa/engine-check.mjs';
try{
  const {values}=parseArgs({options:{config:{type:'string'},output:{type:'string'},'execute-readonly':{type:'boolean'}}});
  if(!values.config||values['execute-readonly']!==true)throw Error('UQA_ENGINE_EXPLICIT_READ_REQUIRED');
  const config=JSON.parse(readPrivateBytes(resolve(values.config),65536).toString('utf8'));
  const result=await checkEngineSnapshots(config),out=JSON.stringify(result,null,2)+'\n';
  if(values.output)writeNewPrivateFile(resolve(values.output),out);
  process.stdout.write(out);process.exitCode=result.status==='PASS'?0:result.status==='FAIL'?1:2;
}catch(error){
  console.error(/^UQA_[A-Z0-9_]+$/.test(error.message)?error.message:'UQA_ENGINE_CHECK_FAILED');process.exitCode=2;
}
