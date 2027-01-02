'use strict';
const {createHash}=require('node:crypto');
const engines=['chromium','firefox','webkit'];
function normalizeBrowserEvidence(v){
 if(!v||!engines.includes(v.engine)||typeof v.version!=='string'||!/^[a-zA-Z0-9][a-zA-Z0-9._+ -]{0,99}$/.test(v.version)||
  !v.viewport||![v.viewport.width,v.viewport.height].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=10000)||
  !['desktop-context','mobile-emulation','unknown'].includes(v.context))throw Error('INVALID_BROWSER_EVIDENCE');
 return {engine:v.engine,version:v.version,viewport:{width:v.viewport.width,height:v.viewport.height},context:v.context};
}
function captureBrowserEvidence(browser,page,projectUse={}){
 const viewport=page.viewportSize();
 if(!viewport)return null;
 return normalizeBrowserEvidence({engine:browser.browserType().name(),version:browser.version(),viewport,
  context:projectUse.isMobile===true?'mobile-emulation':projectUse.isMobile===false?'desktop-context':'unknown'});
}
function summarizeObservedBrowsers(rows){
 const observations=rows.filter(r=>r.evidence).map(r=>({
  caseId:createHash('sha256').update(JSON.stringify(r.caseKey)).digest('hex'),
  ...normalizeBrowserEvidence(r.evidence),status:r.status
 }));
 const groups=new Map();
 for(const o of observations){
  const key=JSON.stringify([o.caseId,o.viewport,o.context]);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(o);
 }
 const browserSpecificFailures=[];
 for(const group of groups.values()){
  const byEngine=new Map();
  for(const o of group){if(!byEngine.has(o.engine))byEngine.set(o.engine,[]);byEngine.get(o.engine).push(o);}
  // Conflicting retries or versions cannot establish a browser-specific failure.
  if([...byEngine.values()].some(list=>new Set(list.map(o=>o.status+'@'+o.version)).size!==1))continue;
  const failed=[...byEngine.values()].filter(list=>list[0].status==='failed');
  const passed=[...byEngine.values()].filter(list=>list[0].status==='passed');
  if(failed.length===1&&passed.length)browserSpecificFailures.push({
   caseId:failed[0][0].caseId,engine:failed[0][0].engine,version:failed[0][0].version,
   viewport:failed[0][0].viewport,context:failed[0][0].context
  });
 }
 return {observations,unattributedCount:rows.length-observations.length,browserSpecificFailures};
}
module.exports={normalizeBrowserEvidence,captureBrowserEvidence,summarizeObservedBrowsers};
