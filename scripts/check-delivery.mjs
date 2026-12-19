import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {spawn,execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {chromium} from '@playwright/test';
const root = fileURLToPath(new URL('../',import.meta.url));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-delivery-'));
const sha=f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const exportTo=(dest,notes='notes.json')=>new Promise((resolve,reject)=>{
  const p=spawn(process.execPath,[path.join(root,'scripts/client-report.mjs'),'results.json','Greek Shop',dest,notes],{cwd:dir,stdio:'inherit'});
  p.on('error',reject);p.on('exit',resolve);
});
try {
  const multiline=Array.from({length:85},(_,i)=>'Γραμμή αναπαραγωγής '+String(i+1).padStart(3,'0')+' — έλεγχος καλαθιού και ποσότητας.').join('\n');
  const raw={stats:{startTime:'2026-12-19T00:00:00Z',unexpected:1},suites:[{title:'Greek Shop · checkout',specs:[{title:'Μεγάλος τίτλος '.repeat(16),tests:[{projectName:'desktop',status:'unexpected',results:[{status:'failed',error:{message:multiline}}]}]}]}]};
  fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(raw));
  const note={version:1,site:'Greek Shop',run:sha(path.join(dir,'results.json')),bugs:[{title:'Έλεγχος ελληνικής αναφοράς',context:'Desktop',steps:multiline,expected:'Σωστή ποσότητα',actual:'Λάθος ποσότητα',impact:'Επίπτωση',decision:'confirmed'}]};
  fs.writeFileSync(path.join(dir,'notes.json'),JSON.stringify(note));
  const noApproval=structuredClone(note);noApproval.bugs[0].image='data:image/png;base64,AAAA';
  fs.writeFileSync(path.join(dir,'unapproved.json'),JSON.stringify(noApproval));
  assert.equal(await exportTo('blocked','unapproved.json'),1);
  assert.ok(!fs.existsSync(path.join(dir,'blocked')));
  assert.equal(await exportTo('missing-parent/delivery'),1);
  const codes=await Promise.all([exportTo('delivery'),exportTo('delivery')]);
  assert.deepEqual(codes.sort(),[0,1]);
  const output=path.join(dir,'delivery');
  const receipt=JSON.parse(fs.readFileSync(path.join(output,'receipt.json')));
  for(const name of ['index.html','report.pdf'])assert.equal(receipt.files[name],sha(path.join(output,name)));
  assert.equal(receipt.run,sha(path.join(dir,'results.json')));
  assert.equal(await exportTo('delivery'),1);
  for(const name of ['index.html','report.pdf'])assert.equal(receipt.files[name],sha(path.join(output,name)));
  const pdf=path.join(output,'report.pdf');
  const info=execFileSync('pdfinfo',[pdf],{encoding:'utf8'});
  assert.ok(Number(/^Pages:\s+(\d+)/m.exec(info)[1])>1);
  const text=execFileSync('pdftotext',['-layout',pdf,'-'],{encoding:'utf8'}).replace(/\s+/g,' ');
  for(const marker of ['Γραμμή αναπαραγωγής 001','Γραμμή αναπαραγωγής 085','Σωστή ποσότητα','Επιβεβαιωμένο'])assert.ok(text.includes(marker),marker);
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({viewport:{width:360,height:800}});
    await page.goto(pathToFileURL(path.join(output,'index.html')).href);
    await page.locator('#app[data-ready="true"]').waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'mobile horizontal overflow');
    assert.match(await page.locator('#app').innerText(),/Γραμμή αναπαραγωγής 085/);
  }finally{await browser.close();}
  console.log('PASS · multipage Greek PDF, narrow HTML, screenshot approval, concurrent export, immutable receipt and failed storage');
}finally{fs.rmSync(dir,{recursive:true,force:true});}
