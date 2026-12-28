import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {requirePrivateOutputDirectory,writePrivateExport,writePrivateBundle} from '../lib/legacy-private-output.mjs';
const repo=fileURLToPath(new URL('../',import.meta.url));
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-legacy-private-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;
}
function run(file,args,root,extra={}){
 const env={PATH:process.env.PATH,HOME:root,QA_PRIVATE_LEGACY_OUTPUT_ROOT:root,...extra};
 // Even a regression cannot make a network request during this test.
 const spy='globalThis.fetch=()=>{process.stderr.write("FETCH_CALLED");throw Error("NETWORK_DISABLED")}';
 const preload='data:text/javascript,'+encodeURIComponent(spy);
 return spawnSync(process.execPath,['--import',preload,path.join(repo,file),...args],
  {cwd:root,env,encoding:'utf8',timeout:20000});
}
test('legacy exports require an owned private directory and never replace files',t=>{
 const root=fixture(t),other=fixture(t),options={root};
 assert.equal(requirePrivateOutputDirectory(root,options),root);
 assert.throws(()=>requirePrivateOutputDirectory(other,options),/ROOT_MISMATCH/);
 assert.throws(()=>requirePrivateOutputDirectory(root,{root:''}),/ROOT_REQUIRED/);
 const file=path.join(root,'report.md');
 writePrivateExport(file,Buffer.from('first'),options);
 assert.equal(fs.readFileSync(file,'utf8'),'first');
 assert.equal(fs.statSync(file).mode&0o077,0);
 assert.throws(()=>writePrivateExport(file,Buffer.from('second'),options));
 assert.equal(fs.readFileSync(file,'utf8'),'first');
 fs.chmodSync(root,0o755);
 assert.throws(()=>writePrivateExport(path.join(root,'other.md'),Buffer.from('x'),options),/DIRECTORY_REQUIRED/);
 fs.chmodSync(root,0o700);
 const link=path.join(root,'alias');fs.symlinkSync(other,link);
 assert.throws(()=>requirePrivateOutputDirectory(link,{root:link}),/SYMLINK/);
 assert.throws(()=>writePrivateExport(path.join(link,'x.md'),Buffer.from('x'),{root:link}),/SYMLINK/);
});
test('a bundle collision leaves existing content and no partial new files',t=>{
 const root=fixture(t),options={root},old=path.join(root,'HANDOFF.md');
 fs.writeFileSync(old,'existing',{mode:0o600});
 assert.throws(()=>writePrivateBundle(root,{'handoff.json':Buffer.from('{}'),'HANDOFF.md':Buffer.from('new')},options));
 assert.equal(fs.readFileSync(old,'utf8'),'existing');
 assert.equal(fs.existsSync(path.join(root,'handoff.json')),false);
 fs.unlinkSync(old);
 writePrivateBundle(root,{'handoff.json':Buffer.from('{}'),'HANDOFF.md':Buffer.from('new')},options);
 assert.equal(fs.readFileSync(old,'utf8'),'new');
});
test('legacy notification sending and paid triage fail before any network call',t=>{
 const root=fixture(t);
 for(const [file,args,env,message] of [
  ['scripts/notify.mjs',['--send','--events','missing.json'],{QA_SLACK_WEBHOOK:'http://127.0.0.1:1'},'NOTIFICATION_SEND_REQUIRES_APPROVED_DELIVERY'],
  ['triage.mjs',[],{QA_ENABLE_PAID_TRIAGE:'1',ANTHROPIC_API_KEY:'synthetic-key'},'LEGACY_PAID_TRIAGE_DISABLED']
 ]){
  const r=run(file,args,root,env);
  assert.equal(r.status,2,r.stderr||r.error?.message);
  assert.match(r.stderr,new RegExp(message));assert.doesNotMatch(r.stderr,/FETCH_CALLED/);
 }
 assert.deepEqual(fs.readdirSync(root),[]);
});
test('legacy notification dry run and private evidence export remain usable',t=>{
 const root=fixture(t);
 fs.writeFileSync(path.join(root,'events.json'),JSON.stringify({events:[
  {id:'finding_1',type:'new',severity:'critical',title:'Cart total mismatch'}
 ]}),{mode:0o600});
 const n=run('scripts/notify.mjs',['--events',path.join(root,'events.json')],root);
 assert.equal(n.status,0,n.stderr||n.error?.message);assert.match(n.stdout,/DRY-RUN/);
 assert.doesNotMatch(n.stderr,/FETCH_CALLED/);
 fs.writeFileSync(path.join(root,'summary.json'),JSON.stringify({gates:[]}),{mode:0o600});
 const out=path.join(root,'report.md'),args=['--summary',path.join(root,'summary.json'),'--out',out];
 const first=run('scripts/build-evidence-report.mjs',args,root);
 assert.equal(first.status,2,first.stderr||first.error?.message);
 assert.match(first.stdout,/Evidence report: INCOMPLETE/);
 const original=fs.readFileSync(out,'utf8');assert.match(original,/INCOMPLETE/);
 const again=run('scripts/build-evidence-report.mjs',args,root);
 assert.notEqual(again.status,0);assert.equal(fs.readFileSync(out,'utf8'),original);
 const denied=run('scripts/build-evidence-report.mjs',['--summary',path.join(root,'summary.json'),'--out',path.join(repo,'unsafe-report.md')],root);
 assert.notEqual(denied.status,0);assert.equal(fs.existsSync(path.join(repo,'unsafe-report.md')),false);
});

test('local triage writes only to the private root and never to a CI summary',t=>{
 const root=fixture(t),summary=path.join(root,'ci-summary.md'),out=path.join(root,'triage.md');
 fs.writeFileSync(path.join(root,'results.json'),JSON.stringify({stats:{expected:0,unexpected:1},suites:[{specs:[{title:'Cart',tests:[{projectName:'chromium',status:'unexpected',results:[{error:{message:'Authorization: Bearer CANARY_119'}}]}]}]}]}));
 const r=run('triage.mjs',['--out',out],root,{GITHUB_STEP_SUMMARY:summary});
 assert.equal(r.status,0,r.stderr||r.error?.message);
 assert.match(r.stdout,/Local triage report saved/);
 assert.equal(fs.existsSync(summary),false);
 const report=fs.readFileSync(out,'utf8');
 assert.match(report,/Αποτέλεσμα QA/);assert.doesNotMatch(report,/CANARY_119/);
 const second=run('triage.mjs',['--out',out],root);
 assert.notEqual(second.status,0);
});

test('private evidence reports redact credential canaries before export',t=>{
 const root=fixture(t),input=path.join(root,'summary.json'),out=path.join(root,'evidence.md');
 fs.writeFileSync(input,JSON.stringify({gates:[{id:'TB-OPS',name:'Authorization: Bearer CANARY_119',
  status:'FAIL',mode:'local',reason:'email=person@example.com'}]}),{mode:0o600});
 const r=run('scripts/build-evidence-report.mjs',['--summary',input,'--out',out],root);
 assert.ok([1,2].includes(r.status),r.stderr||r.error?.message);
 assert.equal(fs.existsSync(out),true,r.stderr);
 const text=fs.readFileSync(out,'utf8');
 assert.doesNotMatch(text,/CANARY_119|person@example[.]com/);
 assert.doesNotMatch(r.stdout,/CANARY_119|person@example[.]com/);
});
