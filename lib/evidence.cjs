'use strict';
// ΤΒ-022 · Τεκμήρια: απόκρυψη προσωπικών στοιχείων σε κείμενο και διαγραφή παλιών αρχείων με καταγεγραμμένη απόδειξη.
// Δεν αποκρύπτει εικόνες (screenshots): αυτό δεν έχει υλοποιηθεί.
const fs = require('node:fs');
const path = require('node:path');
const {createHash}=require('node:crypto');
const {assertPrivatePath}=require('./qbe-private-path.cjs');

function luhn(d) { let s = 0, alt = false; for (let i = d.length - 1; i >= 0; i--) { let n = +d[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } s += n; alt = !alt; } return s % 10 === 0; }

function redactText(input) {
  const found = {};
  const hit = k => { found[k] = (found[k] || 0) + 1; };
  let t = String(input);
  t = t.replace(/\b(?:\d[ -]?){13,19}\b/g, m => { const d = m.replace(/\D/g, ''); if (d.length >= 13 && d.length <= 19 && luhn(d)) { hit('card'); return '[κάρτα]'; } return m; });
  t = t.replace(/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}(?:\s?[A-Z0-9]{1,3})?\b/g, m => { if (m.replace(/\s/g, '').length < 15) return m; hit('iban'); return '[IBAN]'; });
  t = t.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, () => { hit('email'); return '[email]'; });
  t = t.replace(/(?<![\w])(?:\+|00)\d{1,3}[\s-]?\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}\b|\b69\d{8}\b|\b2\d{9}\b/g, () => { hit('phone'); return '[τηλέφωνο]'; });
  t = t.replace(/\bBearer\s+[A-Za-z0-9._~+/=-]{16,}/g, () => { hit('token'); return 'Bearer [token]'; });
  t = t.replace(/\b(api[_-]?key|token|secret|password|passwd|κωδικός)(\s*[:=]\s*)(?!\[)[^\s,;"']+/gi, (m, k, sep) => { hit('secret'); return `${k}${sep}[κρυφό]`; });
  return { text: t, found };
}

function inspectPrune(dir,{days,now=Date.now(),root}){
  if(typeof root!=='string'||!path.isAbsolute(root)||typeof dir!=='string')
    throw Error('PRUNE_PRIVATE_ROOT_REQUIRED');
  const base=assertPrivatePath(root),abs=path.resolve(dir);
  if(!abs.startsWith(base+path.sep))throw Error('Μη επιτρεπτός φάκελος διαγραφής');
  assertPrivatePath(abs);
  const rootStat=fs.lstatSync(base);
  if(!rootStat.isDirectory()||fs.realpathSync(base)!==base||(rootStat.mode&0o077)!==0||
    (typeof process.getuid==='function'&&rootStat.uid!==process.getuid()))
    throw Error('PRUNE_PRIVATE_ROOT_REQUIRED');
  if(!Number.isFinite(days)||days<=0||!Number.isFinite(now))throw Error('Το --days πρέπει να είναι θετικός αριθμός');
  const cutoff=now-days*864e5,records=[];
  if(!Number.isFinite(cutoff))throw Error('PRUNE_INVALID_CUTOFF');
  let entries=0;
  function walk(directory,depth=0){
    if(depth>64)throw Error('PRUNE_SCAN_LIMIT');
    assertPrivatePath(directory);
    if(!fs.lstatSync(directory).isDirectory())throw Error('PRUNE_DIRECTORY_REQUIRED');
    for(const name of fs.readdirSync(directory).sort()){
      if(++entries>100000)throw Error('PRUNE_SCAN_LIMIT');
      const file=assertPrivatePath(path.join(directory,name)),st=fs.lstatSync(file);
      if(st.isDirectory()){walk(file,depth+1);continue;}
      if(!st.isFile()||st.nlink!==1)throw Error('PRUNE_UNSAFE_ENTRY');
      if(st.mtimeMs<cutoff)records.push({file:path.relative(base,file).split(path.sep).join('/'),
       bytes:st.size,dev:st.dev,ino:st.ino,mtimeMs:st.mtimeMs,
       ageDays:Math.floor((now-st.mtimeMs)/864e5)});
    }
  }
  walk(abs);
  const identity=records.map(({file,bytes,dev,ino,mtimeMs})=>({file,bytes,dev,ino,mtimeMs}));
  const sha256=createHash('sha256').update(JSON.stringify({version:1,root:base,directory:abs,days,files:identity})).digest('hex');
  return {sha256,records,base};
}
function planPrune(dir,options){
 const {sha256,records}=inspectPrune(dir,options);
 return {sha256,files:records.map(({file,bytes,ageDays})=>({file,bytes,ageDays}))};
}
function pruneDir(dir,{days,now=Date.now(),root,dryRun=true,expectedPlanSha256}={}){
 const {sha256,records,base}=inspectPrune(dir,{days,now,root});
 if(dryRun)return records.map(({file,bytes,ageDays})=>({file,bytes,ageDays}));
 if(typeof expectedPlanSha256!=='string'||expectedPlanSha256!==sha256)throw Error('PRUNE_PLAN_MISMATCH');
 const removed=[],directories=new Set(),target=path.resolve(dir);
 try{
  for(const record of records){
   const file=assertPrivatePath(path.join(base,record.file)),st=fs.lstatSync(file);
   if(!st.isFile()||st.nlink!==1||st.dev!==record.dev||st.ino!==record.ino||
     st.size!==record.bytes||st.mtimeMs!==record.mtimeMs)throw Error('PRUNE_PLAN_MISMATCH');
   fs.unlinkSync(file);
   removed.push({file:record.file,bytes:record.bytes,ageDays:record.ageDays});
   for(let p=path.dirname(file);p!==target&&p.startsWith(target+path.sep);p=path.dirname(p))directories.add(p);
  }
  for(const directory of [...directories].sort((a,b)=>b.length-a.length)){
   assertPrivatePath(directory);
   try{fs.rmdirSync(directory);}catch(error){if(!['ENOTEMPTY','ENOENT','EEXIST'].includes(error.code))throw error;}
  }
 }catch(error){error.removed=removed;throw error;}
 return removed;
}

module.exports = { redactText, planPrune, pruneDir };
