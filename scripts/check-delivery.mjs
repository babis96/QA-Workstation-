import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {spawn,execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {chromium} from '@playwright/test';
import {prepareDashboardFixture} from '../tests/helpers/prepare-dashboard-fixture.mjs';
const root = fileURLToPath(new URL('../',import.meta.url));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-delivery-'));
const sha=f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex');
let fixtureEnv;
const exportTo=(dest,notes='notes.json')=>new Promise((resolve,reject)=>{
  const p=spawn(process.execPath,[path.join(root,'scripts/client-report.mjs'),'results.json','Greek Shop',dest,notes],{cwd:dir,env:{...process.env,...fixtureEnv},stdio:'inherit'});
  p.on('error',reject);p.on('exit',resolve);
});
try {
  const multiline=Array.from({length:85},(_,i)=>'Γραμμή αναπαραγωγής '+String(i+1).padStart(3,'0')+' — έλεγχος καλαθιού και ποσότητας.').join('\n');
  const raw={stats:{startTime:'2026-12-19T00:00:00Z',unexpected:1},suites:[{title:'Greek Shop · checkout',specs:[{title:'Μεγάλος τίτλος '.repeat(16),tests:[{projectName:'desktop',status:'unexpected',results:[{status:'failed',error:{message:multiline}}]}]}]}]};
  fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(raw),{mode:0o600});
  fixtureEnv=prepareDashboardFixture(dir,'Greek Shop');
  const note={version:1,site:'Greek Shop',run:sha(path.join(dir,'results.json')),bugs:[{title:'Έλεγχος ελληνικής αναφοράς',context:'Desktop',steps:multiline,expected:'Σωστή ποσότητα',actual:'Λάθος ποσότητα',impact:'Επίπτωση',decision:'confirmed'}]};
  fs.writeFileSync(path.join(dir,'notes.json'),JSON.stringify(note));
  const noApproval=structuredClone(note);noApproval.bugs[0].image='data:image/png;base64,AAAA';
  fs.writeFileSync(path.join(dir,'unapproved.json'),JSON.stringify(noApproval));
  assert.equal(await exportTo('blocked','unapproved.json'),1);
  assert.ok(!fs.existsSync(path.join(dir,'blocked')));
  assert.equal(await exportTo('missing-parent/delivery'),1);
  // Kill a real exporter after its dashboard is generated but before the PDF child starts.
  // The preload is test-only and does not change the production exporter.
  const marker=path.join(dir,'before-pdf');
  const preload=path.join(dir,'interrupt.cjs');
  fs.writeFileSync(preload,`const cp=require('node:child_process');const fs=require('node:fs');const orig=cp.execFileSync;
if(process.argv[1]?.endsWith('client-report.mjs'))cp.execFileSync=function(file,args,opts){
 if(args?.[0]?.endsWith('report-pdf.mjs')){fs.writeFileSync(process.env.QA_INTERRUPT_MARKER,'before PDF');Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,60000);}
 return orig.call(cp,file,args,opts);
};require('node:module').syncBuiltinESMExports();`);
  const abort=spawn(process.execPath,['--require',preload,path.join(root,'scripts/client-report.mjs'),'results.json','Greek Shop','interrupted','notes.json'],{cwd:dir,env:{...process.env,...fixtureEnv,QA_INTERRUPT_MARKER:marker},stdio:'inherit'});
  const stopped=new Promise((resolve,reject)=>{abort.on('error',reject);abort.on('exit',(code,signal)=>resolve({code,signal}));});
  try {
    for(let i=0;i<200 && !fs.existsSync(marker);i++)await new Promise(r=>setTimeout(r,25));
    assert.ok(fs.existsSync(marker),'exporter did not reach PDF boundary');
    abort.kill('SIGKILL');
    assert.deepEqual(await stopped,{code:null,signal:'SIGKILL'});
  } finally { if(abort.exitCode===null && abort.signalCode===null)abort.kill('SIGKILL'); }
  assert.ok(!fs.existsSync(path.join(dir,'interrupted')),'interrupted export must not be delivered');
  assert.ok(fs.existsSync(path.join(dir,'interrupted.qa-lock')),'stale lock must prevent unsafe retry');
  assert.equal(await exportTo('interrupted'),1);
  // Recover only our dedicated temporary fixture, after confirming the old process has stopped.
  const abandoned=fs.readdirSync(dir).filter(n=>n.startsWith('.qa-export-'));
  assert.equal(abandoned.length,1);
  fs.rmSync(path.join(dir,abandoned[0]),{recursive:true});
  fs.unlinkSync(path.join(dir,'interrupted.qa-lock','pid'));
  fs.rmdirSync(path.join(dir,'interrupted.qa-lock'));
  assert.equal(await exportTo('interrupted'),0);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir,'interrupted.pending/receipt.json'))).run,sha(path.join(dir,'results.json')));
  const codes=await Promise.all([exportTo('delivery'),exportTo('delivery')]);
  assert.deepEqual(codes.sort(),[0,1]);
  assert.ok(!fs.existsSync(path.join(dir,'delivery')),'unapproved output must remain staged');
  const output=path.join(dir,'delivery.pending');
  const receipt=JSON.parse(fs.readFileSync(path.join(output,'receipt.json')));
  for(const name of ['index.html','report.pdf'])assert.equal(receipt.files[name],sha(path.join(output,name)));
  assert.equal(receipt.run,sha(path.join(dir,'results.json')));
  assert.equal(await exportTo('delivery'),1);
  for(const name of ['index.html','report.pdf'])assert.equal(receipt.files[name],sha(path.join(output,name)));
  const pdf=path.join(output,'report.pdf');
  const info=execFileSync('pdfinfo',[pdf],{encoding:'utf8'});
  assert.ok(Number(/^Pages:\s+(\d+)/m.exec(info)[1])>1);
  const text=execFileSync('pdftotext',['-raw',pdf,'-'],{encoding:'utf8'}).replace(/\s+/g,' ');
  const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('el');
  for(const marker of ['Γραμμή αναπαραγωγής 001','Γραμμή αναπαραγωγής 085','Σωστή ποσότητα','Επιβεβαιωμένο'])assert.ok(fold(text).includes(fold(marker)),marker);
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({viewport:{width:360,height:800}});
    await page.goto(pathToFileURL(path.join(output,'index.html')).href);
    await page.locator('body[data-premium-version="4"] .premium-page').first().waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'mobile horizontal overflow');
    assert.match(await page.locator('body').innerText(),/Γραμμή αναπαραγωγής 085/);
  }finally{await browser.close();}
  console.log('PASS · multipage Greek PDF, narrow HTML, screenshot approval, interruption recovery, concurrent export, immutable receipt and failed storage');
}finally{fs.rmSync(dir,{recursive:true,force:true});}

await import("./check-p0-browser.mjs");
