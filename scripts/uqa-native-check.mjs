import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { readPrivateBytes,writeNewPrivateFile } from '../lib/universal-qa/private-files.mjs';
import { checkNativeSession } from '../lib/universal-qa/native-session.mjs';
try{
  const {values}=parseArgs({options:{config:{type:'string'},output:{type:'string'}}});
  if(!values.config)throw Error('UQA_NATIVE_CONFIG');
  const c=JSON.parse(readPrivateBytes(resolve(values.config),65536).toString('utf8'));
  const r=await checkNativeSession(c),out=JSON.stringify(r,null,2)+'\n';
  if(values.output)writeNewPrivateFile(resolve(values.output),out);
  process.stdout.write(out);process.exitCode=r.status==='PASS'?0:1;
}catch(error){
  console.error(/^UQA_[A-Z0-9_]+$/.test(error.message)?error.message:'UQA_NATIVE_CHECK_FAILED');
  process.exitCode=2;
}
