import fs from 'node:fs';
import path from 'node:path';
import {sha} from './phase-eh-gates.mjs';
import {inspectExportPrivacy} from '../dashboard/privacy-guard.mjs';
// Inventory potential export entrypoints. Unknown or changed files require review.
export function exportInventory(root){
 const out=[];
 function visit(dir){
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
   if(['.git','node_modules','artifacts'].includes(entry.name))continue;
   const p=path.join(dir,entry.name),rel=path.relative(root,p).split(path.sep).join('/');
   if(entry.isDirectory()){if(['scripts','dashboard','lib'].some(n=>rel===n||rel.startsWith(n+'/')))visit(p);continue;}
   if(!entry.isFile()||!/[.](?:mjs|cjs)$/.test(entry.name)||/[.]test[.](?:mjs|cjs)$/.test(entry.name))continue;
   const source=fs.readFileSync(p,'utf8');
   if(/writeFile|copyFile|createWriteStream|[.]pdf[(]|printToPDF/.test(source)||
    (source.includes('aster-private-output.mjs')&&/writeAsterOutput|writeAsterJson/.test(source))||
    (source.includes('./private-export-transaction.mjs')&&source.includes('publishPrivateBytes'))||
    (source.includes('private-record-store.mjs')&&/writePrivateBytes|writePrivateJson/.test(source))||
    ((source.includes('lib/legacy-private-output.mjs')||source.includes('./legacy-private-output.mjs'))&&/writePrivateExport|writePrivateBundle|writePrivateReportPdfBundle/.test(source))||
    (source.includes('legacy-gate-output.mjs')&&source.includes('publishLegacyGateOutput'))||
    (source.includes('private-client-reports.mjs')&&source.includes('withPrivateClientReports'))||
    (source.includes('private-artifact-files.mjs')&&source.includes('writePrivateArtifact'))||
    (source.includes('private-comparison-state.mjs')&&source.includes('withPrivateComparisonState'))||
    (source.includes('private-trace-summary.mjs')&&source.includes('exportSignedTraceSummary'))||
    (source.includes('signed-private-artifact.mjs')&&source.includes('exportPrivateArtifact'))){
    const signals={
     scope:/scope|tenantId|runKey/i.test(source),
     privacy:/scrub|redact|privacy|privatePath|assertPrivatePath/i.test(source),
     approval:/requireApproval|approveDelivery|PUBLISH_APPROVED/i.test(source)
    };
    const guarded=['scripts/client-report.mjs','lib/phase-eh-service.mjs'].includes(rel);
    const findings=[];
    if(!signals.scope)findings.push('SCOPE_BINDING_UNCONFIRMED');
    if(!signals.privacy)findings.push('PRIVACY_REVIEW_REQUIRED');
    if(!signals.approval)findings.push('APPROVAL_BINDING_UNCONFIRMED');
    out.push({path:rel,sha256:sha(source),assessment:'static',signals,findings,
     disposition:guarded?'guarded-path-review':'internal-review-required'});
   }
  }
 }
 visit(root);return out.sort((a,b)=>a.path.localeCompare(b.path));
}
export function checkExportInventory(root){
 // Preserve the historical register. The current integration has its own
 // separately reviewed inventory, including newly added exporters.
 const current=path.join(root,'config/first-client-export-inventory.json');
 const file=fs.existsSync(current)?current:path.join(root,'config/phase-eh-export-register.json');
 const register=JSON.parse(fs.readFileSync(file,'utf8'));
 if(JSON.stringify(register)!==JSON.stringify(exportInventory(root)))throw Error('EXPORT_INVENTORY_CHANGED');
 return register;
}
// Public metadata is constructed from a closed schema before rendering.
export function assertPublicMetadata(value){
 if(!value||Object.keys(value).sort().join(',')!=='caseId,engine,status'||
  !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(value.caseId)||
  !['chromium','firefox','webkit'].includes(value.engine)||
  !['expected','unexpected','skipped'].includes(value.status)||
  !inspectExportPrivacy(value).safe)throw Error('INVALID_PUBLIC_METADATA');
 return {...value};
}
