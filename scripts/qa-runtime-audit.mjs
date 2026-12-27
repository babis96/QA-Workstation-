import {auditRuntime} from '../lib/runtime-preflight.mjs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const result=auditRuntime({root});
console.log(JSON.stringify(result,null,2));
if(!result.ready)process.exitCode=1;
