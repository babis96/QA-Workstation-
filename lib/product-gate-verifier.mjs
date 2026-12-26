import {createHash} from 'node:crypto';
import {sourceManifest} from './phase-eh-gates.mjs';
export const digest=value=>createHash('sha256').update(value).digest('hex');
// Mandatory suites may use either Node module format. Paths stay inside the test roots.
export function isProductSuitePath(value){
 return typeof value==='string'&&/^(?:tests|scripts)\/(?:[a-zA-Z0-9._-]+\/)*[a-zA-Z0-9._-]+\.test\.(?:mjs|cjs)$/.test(value)&&
  !value.split('/').some(part=>part==='.'||part==='..');
}
export function sourceDigest(root,omit=[]){
 return digest(JSON.stringify(sourceManifest(root,omit)));
}
// Read TAP as individual results. Summary counts alone never establish coverage.
export function verifySuiteTap(tap,required){
 if(!Array.isArray(required)||!required.length||new Set(required).size!==required.length)throw Error('INVALID_REQUIRED_NAMES');
 if(typeof tap!=='string'||!tap.endsWith('\n'))throw Error('TRUNCATED_TAP');
 const lines=tap.split('\n'),results=[];
 const plans=lines.map((line,index)=>({line,index})).filter(x=>/^1\.\.\d+\s*$/.test(x.line));
 if(lines[0]!=='TAP version 13'||plans.length!==1||Number(plans[0].line.match(/^1\.\.(\d+)/)[1])!==required.length)
  throw Error('INVALID_TAP_PLAN');
 const planIndex=plans[0].index;
 const nonempty=lines.filter(line=>line.trim());
 if(!/^# duration_ms \d+(?:\.\d+)?\s*$/.test(nonempty.at(-1)||''))throw Error('TRUNCATED_TAP');
 for(const [index,line] of lines.entries()){
  const m=/^(ok|not ok) (\d+) - (.*)$/.exec(line);
  if(!m)continue;
  if(index>=planIndex)throw Error('INVALID_TAP_PLAN');
  if(m[1]!=='ok'||/#\s*(?:SKIP|TODO)\b/i.test(m[3]))throw Error('NON_PASS_RESULT');
  results.push({number:Number(m[2]),name:m[3]});
 }
 if(results.length!==required.length||results.some((r,i)=>r.number!==i+1)||
  new Set(results.map(r=>r.name)).size!==results.length||
  required.some(name=>!results.some(r=>r.name===name)))throw Error('REQUIRED_RESULTS_MISMATCH');
 for(const [name,wanted] of [['tests',required.length],['pass',required.length],['fail',0],['cancelled',0],['skipped',0],['todo',0]]){
  const matches=lines.map((line,index)=>({line,index})).filter(x=>new RegExp('^# '+name+' \\d+\\s*$').test(x.line));
  if(matches.length!==1||matches[0].index<=planIndex||Number(matches[0].line.split(/\s+/)[2])!==wanted)throw Error('INVALID_TAP_SUMMARY_'+name);
 }
 return results.map(r=>r.name);
}
