import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const file=fileURLToPath(new URL('../tests/qa-hub-private.test.mjs',import.meta.url));
const result=spawnSync(process.execPath,['--test',file],{
 stdio:'inherit',env:{...process.env,QA_HUB_TEST_POWERSHELL:process.argv.includes('--powershell')?'1':'0'}
});
process.exitCode=result.status??2;
