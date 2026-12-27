import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import gates from './gate-report.cjs';

export const required=['TB-OPS','TB-036','TB-037','TB-SEC','TB-039'];
export function revision(){
  const cwd=fileURLToPath(new URL('../',import.meta.url));
  const git=args=>execFileSync('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
  try{
    const head=git(['rev-parse','HEAD']);
    if(!/^[a-f0-9]{40,64}$/.test(head)||git(['status','--porcelain','--untracked-files=normal']))return null;
    return head===git(['rev-parse','HEAD'])?head:null;
  }
  catch{return null}
}
export function read(file){
  try{return JSON.parse(fs.readFileSync(file,'utf8')) || {}}catch{return {}}
}
export const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
export function decision(summary,head=revision(),now=Date.now()){
  const age=now-Date.parse(summary?.timestamp);
  if(!head || summary?.revision!==head || !(age>=0 && age<=86400000) ||
     !Array.isArray(summary.gates) || summary.gates.some(g=>!g?.id)) return 'INCOMPLETE';
  const map=new Map(summary.gates.map(g=>[g.id,g.status]));
  if(map.size!==summary.gates.length || required.some(id=>!map.has(id)))return 'INCOMPLETE';
  const actual=gates.summarizeGates(summary.gates);
  if(actual.failed || summary.overallStatus==='NO-GO')return 'NO-GO';
  if(required.some(id=>map.get(id)!=='PASS') ||
     ['passed','failed','skipped','total','overallStatus'].some(k=>actual[k]!==summary[k]))return 'INCOMPLETE';
  return actual.overallStatus;
}
export function handoff(summary,receipt,secretOK){
  const status=decision(summary);
  if(!secretOK || status==='NO-GO'||receipt.readiness==='NO-GO')return 'NO-GO';
  return status==='GO' && receipt.readiness==='GO' && receipt.secretsOk===true &&
    receipt.missingFiles?.length===0 && receipt.summaryHash===digest(summary)?'GO':'INCOMPLETE';
}
