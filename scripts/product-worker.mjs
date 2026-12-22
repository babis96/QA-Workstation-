import fs from 'node:fs';
import {randomUUID} from 'node:crypto';
import {spawnSync} from 'node:child_process';
export function select(backlog) {
  if (backlog.policy?.paid !== false || backlog.policy?.mainWrites !== false || backlog.policy?.customerData !== false) throw Error('unsafe policy');
  return backlog.tasks.find(t=>t.status==='pending') ?? null;
}
export function run(backlog, execute) {
  const task=select(backlog);
  if (!task) return {status:'idle'};
  if(task.id!=='CP-001') return {status:'implementation-required',task:task.id};
  const result=execute();
  return {task:task.id,status:result===0?'unit-gate-pass':'failed',exitCode:result};
}
if(process.argv[1]?.endsWith('product-worker.mjs')){
  const backlog=JSON.parse(fs.readFileSync(new URL('../development/backlog.json',import.meta.url)));
  const result=run(backlog,()=>spawnSync(process.execPath,['--test',...fs.readdirSync('tests').filter(n=>n.endsWith('.test.mjs')||/^qbe-.*\.test\.cjs$/.test(n)).map(n=>'tests/'+n)],{stdio:'inherit',timeout:120000}).status);
  fs.mkdirSync('development/checkpoints',{recursive:true});
  const id=randomUUID();
  const target='development/checkpoints/'+id+'.json';
  fs.writeFileSync(target+'.tmp',JSON.stringify({id,at:new Date().toISOString(),...result},null,2)+'\n',{flag:'wx'});
  fs.renameSync(target+'.tmp',target);
  console.log(JSON.stringify(result));
  if(result.status==='failed')process.exitCode=1;
}
