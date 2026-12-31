import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {boundaryIds} from './ecja-local-boundary-worker.mjs';
const exec=promisify(execFile),script=fileURLToPath(new URL('../scripts/ecja-local-boundary.mjs',import.meta.url));
export const localBoundaryCaseIds=()=>[...boundaryIds];
export async function runLocalBoundaryCoverage({ids=boundaryIds}={}){
 if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!boundaryIds.includes(id)))
  throw Error('BOUNDARY_PLAN_INVALID');
 try{
  const {stdout}=await exec(process.execPath,[script,...ids],{env:{PATH:process.env.PATH||''},timeout:60000,maxBuffer:1000000});
  const rows=JSON.parse(stdout);
  if(!Array.isArray(rows)||rows.length!==ids.length||rows.some((r,i)=>r.id!==ids[i]||r.status!=='observed-local'))
   throw Error('BOUNDARY_RESULT_INVALID');
  return rows;
 }catch{return ids.map(id=>({id,status:'failed',reason:'BOUNDARY_OBSERVATION_FAILED'}));}
}
