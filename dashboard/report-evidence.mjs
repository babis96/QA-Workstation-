import path from 'node:path';
import { inspectExportPrivacy } from './privacy-guard.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {assertClientSummaryFields} from '../lib/client-summary-fields.mjs';
import {retestRegister} from '../lib/dashboard-retest-proof.mjs';
import {privateArtifactDirectory} from '../lib/private-artifact-files.mjs';
import {writePrivateExport} from '../lib/legacy-private-output.mjs';
import {uuid} from '../lib/private-record-store.mjs';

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
  return retestRegister(cfg,rows,prior);
}

export function archiveRun(dir,summary) {
  if (!uuid(summary?.runId)) throw Error('Invalid run ID');
  assertClientSummaryFields(summary);
  assertClientArtifactValues(summary);
  const data=JSON.stringify(summary,null,2);
  if (!inspectExportPrivacy({text:data}).safe) throw Error('Export privacy review required');
  const root=privateArtifactDirectory(dir);
  const folder=privateArtifactDirectory(path.join(root,'runs'),{create:true});
  writePrivateExport(path.join(folder,summary.runId+'.json'),Buffer.from(data),{root:folder});
}
