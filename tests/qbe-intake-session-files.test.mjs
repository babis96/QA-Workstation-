import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('../scripts/qbe-intake-serve.cjs',import.meta.url));
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'intake'};
function setup(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-intake-session-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const db=path.join(root,'state.sqlite'),config=path.join(root,'scope.json'),link=path.join(root,'session.link');
 fs.writeFileSync(config,JSON.stringify({scope}),{mode:0o600});
 return {root,db,config,link};
}
function rejected({db,config,link}){
 const result=spawnSync(process.execPath,[script,db,config,link],{encoding:'utf8',timeout:10000});
 assert.ifError(result.error);assert.notEqual(result.status,0);
 return result;
}
async function start(t,{db,config,link}){
 const child=spawn(process.execPath,[script,db,config,link],{stdio:['ignore','pipe','pipe']});
 t.after(()=>{if(child.exitCode===null&&child.signalCode===null)child.kill('SIGKILL');});
 let output='',errors='';
 child.stderr.on('data',v=>errors+=v);
 await new Promise((resolve,reject)=>{
  child.stdout.on('data',v=>{output+=v;if(output.includes('Local intake session ready.'))resolve();});
  child.once('error',reject);child.once('close',code=>reject(Error('INTAKE_EXITED '+code+' '+errors)));
 });
 return {child,output};
}
test('intake session rejects shared paths, unsafe inputs and existing links before opening the database',t=>{
 const p=setup(t);
 fs.writeFileSync(p.link,'existing',{mode:0o600});
 rejected(p);assert.equal(fs.readFileSync(p.link,'utf8'),'existing');assert.equal(fs.existsSync(p.db),false);
 fs.unlinkSync(p.link);fs.chmodSync(p.root,0o755);
 assert.match(rejected(p).stderr,/INTAKE_PRIVATE_DIRECTORY_REQUIRED/);
 fs.chmodSync(p.root,0o700);fs.chmodSync(p.config,0o644);
 assert.match(rejected(p).stderr,/INTAKE_PRIVATE_FILE_REQUIRED/);
 fs.chmodSync(p.config,0o600);fs.symlinkSync(p.config,p.link);
 rejected(p);assert.equal(fs.existsSync(p.db),false);
});
test('intake session removes only its own unchanged private link',{timeout:20000},async t=>{
 const p=setup(t),{child,output}=await start(t,p);
 const content=fs.readFileSync(p.link,'utf8'),url=new URL(content.trim());
 assert.equal(fs.statSync(p.link).mode&0o077,0);assert.equal(fs.statSync(p.db).mode&0o077,0);
 assert.ok(!output.includes(url.hash.slice(7)));
 const token=url.hash.slice('#token='.length);
 const response=await fetch(url.origin+'/api/intake',{headers:{Authorization:'Bearer '+token}});
 assert.equal(response.status,200);
 fs.renameSync(p.link,p.link+'.saved');fs.writeFileSync(p.link,'replacement',{mode:0o600});
 const closed=once(child,'close');child.kill('SIGTERM');assert.equal((await closed)[0],0);
 assert.equal(fs.readFileSync(p.link,'utf8'),'replacement');
 assert.equal(fs.readFileSync(p.link+'.saved','utf8'),content);
});
test('intake session removes its own link after shutdown',{timeout:20000},async t=>{
 const p=setup(t),{child}=await start(t,p);
 const closed=once(child,'close');child.kill('SIGTERM');assert.equal((await closed)[0],0);
 assert.equal(fs.existsSync(p.link),false);assert.equal(fs.existsSync(p.db),true);
});
