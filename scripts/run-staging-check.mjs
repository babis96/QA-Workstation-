import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {requirePrivateOutputDirectory} from '../lib/legacy-private-output.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
try{
 const {values}=parseArgs({options:{'out-dir':{type:'string'},config:{type:'string'}}});
 const directory=requirePrivateOutputDirectory(values['out-dir'],{root:process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT});
 const config=values.config||'config/qa.targets.staging.example.json';
 if(config!=='config/qa.targets.staging.example.json')throw Error('STAGING_CONFIG_REVIEW_REQUIRED');
 const env={};
 for(const key of ['PATH','HOME','USERPROFILE','SystemRoot','SYSTEMROOT','TEMP','TMP','TMPDIR','LANG','LC_ALL'])
  if(typeof process.env[key]==='string')env[key]=process.env[key];
 env.QA_PRIVATE_LEGACY_OUTPUT_ROOT=directory;
 const options={cwd:root,env,stdio:'pipe',timeout:300000,maxBuffer:16000000};
 execFileSync(process.execPath,['scripts/run-api-contracts.mjs','--config',config,
  '--out',path.join(directory,'api-contracts.json')],options);
 execFileSync(process.execPath,['scripts/run-perf-budget.mjs','--out',path.join(directory,'perf-budget.json')],options);
 console.log(JSON.stringify({gate:'TB-053-staging-check',overallStatus:'GO',scope:'local fixture'}));
}catch{
 console.error('STAGING_CHECK_REVIEW_REQUIRED');
 process.exitCode=2;
}
