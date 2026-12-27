import fs from 'node:fs';
import path from 'node:path';
import { inspectExportPrivacy } from './privacy-guard.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';

export function cleanPath(value,base) {
  if (!value) return undefined;
  return new URL(value,base).pathname;
}

// Preserve the underlying runner status except where recorded amounts contradict it.
export function reconcile(row) {
  if (!row.money) return row;
  const {expectedCents,uiCents,apiCents,orderCents,currency}=row.money;
  if (![expectedCents,uiCents,apiCents].every(Number.isSafeInteger) || !/^[A-Z]{3}$/.test(currency||''))
    return row.status==='FAIL'?row:{...row,status:'ERROR',details:'Missing monetary evidence'};
  const delta=[uiCents,apiCents,orderCents].some(n=>n!=null && n!==expectedCents);
  return delta?{...row,status:'FAIL',level:'BLOCKER',severity:'BLOCKER',details:'Amount differs from agreed total',
    impact:'The shown or charged amount differs from the expected total.',
    close:'Verify the same expected amount in the UI, API and order record.'}:row;
}

export function evidenceContext(cfg,rows,prior) {
  const {build,scope,limits}=cfg;
  const context={build,scope,limits};
  if (prior?.slug!==cfg.slug || prior?.baseUrl!==cfg.baseUrl || !prior?.runId ||
      !Array.isArray(prior.rows) || prior.client!==cfg.name) return context;
  const retests=[];
  // A missing check must survive more than one skipped run.
  const carried=(prior.context?.retests||[]).filter(r=>r.state==='Not retested' && r.original);
  const oldRows=new Map(prior.rows.map(r=>[r.id,r]));
  for(const item of carried)oldRows.set(item.id,item.original);
  for(const old of oldRows.values()) {
    const current=rows.find(r=>r.id===old.id);
    const previousIssue=prior.context?.retests?.find(r=>r.id===old.id);
    if (old.status==='PASS' && !previousIssue && current?.status==='PASS') continue;
    if (old.status==='PASS' && !previousIssue && !current) continue;
    const comparable=!!current && old.path===current.path && old.expected===current.expected &&
      old.method===current.method && old.browser===current.browser && old.device===current.device &&
      old.scopeHash===current.scopeHash;
    let state='Not retested';
    if(comparable && ['FAIL','WARN','PASS'].includes(current.status)) {
      if(current.status==='PASS') state='Passed on retest';
      else if(old.status==='PASS') state=previousIssue?'Reopened':'New';
      else state='Still open';
    }
    if(state==='Not retested' && old.status==='PASS' && previousIssue?.state==='Passed on retest')continue;
    retests.push({id:old.id,state,...(state==='Not retested'?{original:old}:{}),previousBuild:prior.context?.build || prior.runId,
      evidence:comparable?current.id:'Scope changed'});
  }
  context.retests=retests;
  return context;
}

export function archiveRun(dir,summary) {
  if (!/^[a-f0-9-]{36}$/.test(summary.runId)) throw Error('Invalid run ID');
  assertClientArtifactValues(summary);
  const data=JSON.stringify(summary,null,2);
  if (!inspectExportPrivacy({text:data}).safe) throw Error('Export privacy review required');
  const folder=path.join(dir,'runs');
  fs.mkdirSync(folder,{recursive:true});
  fs.writeFileSync(path.join(folder,summary.runId+'.json'),data,{flag:'wx',mode:0o600});
}
