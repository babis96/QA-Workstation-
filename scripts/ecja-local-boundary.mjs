#!/usr/bin/env node
import {fileURLToPath} from 'node:url';
import {executeBoundaryCases,boundaryIds} from '../lib/ecja-local-boundary-worker.mjs';
// This entrypoint runs only in the isolated local worker process.
try{
 const ids=process.argv.slice(2);
 if(!ids.length||ids.some(id=>!boundaryIds.includes(id)))throw Error('INVALID_IDS');
 const rows=await executeBoundaryCases(ids);
 console.log(JSON.stringify(rows));
 process.exitCode=rows.every(r=>r.status==='observed-local')?0:2;
}catch{console.error('BOUNDARY_OBSERVATION_FAILED');process.exitCode=2;}
