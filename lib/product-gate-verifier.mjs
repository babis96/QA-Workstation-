import {createHash} from 'node:crypto';
import {sourceManifest} from './phase-eh-gates.mjs';
export const digest=value=>createHash('sha256').update(value).digest('hex');
export function sourceDigest(root,omit=[]){
 return digest(JSON.stringify(sourceManifest(root,omit)));
}
// Read TAP as individual results. Summary counts alone never establish coverage.
export function verifySuiteTap(tap,required){
 if(!Array.isArray(required)||!required.length||new Set(required).size!==required.length)throw Error('INVALID_REQUIRED_NAMES');
 const lines=tap.split('\n'),results=[];
 for(const line of lines){
  const m=/^(ok|not ok) (\d+) - (.*)$/.exec(line);
  if(!m)continue;
  if(m[1]!=='ok'||/#\s*(?:SKIP|TODO)\b/i.test(m[3]))throw Error('NON_PASS_RESULT');
  results.push({number:Number(m[2]),name:m[3]});
 }
 if(results.length!==required.length||results.some((r,i)=>r.number!==i+1)||
  new Set(results.map(r=>r.name)).size!==results.length||
  required.some(name=>!results.some(r=>r.name===name)))throw Error('REQUIRED_RESULTS_MISMATCH');
 for(const [name,wanted] of [['tests',required.length],['pass',required.length],['fail',0],['cancelled',0],['skipped',0],['todo',0]]){
  const matches=lines.filter(l=>new RegExp('^# '+name+' \\d+\\s*$').test(l));
  if(matches.length!==1||Number(matches[0].split(/\s+/)[2])!==wanted)throw Error('INVALID_TAP_SUMMARY_'+name);
 }
 return results.map(r=>r.name);
}
