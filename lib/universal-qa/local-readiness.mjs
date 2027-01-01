import { rehearsalSchema,scenarios,scenarioChecks,scenarioIds,requiredChecks,runtimeFingerprint } from './rehearsal-contract.mjs';

const hash=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);

// A local receipt describes synthetic execution only. It cannot certify a client.
export function evaluateLocalReadiness(receipt,{scope='full',packageReceipt=null,
  sourceDigest=runtimeFingerprint()}={}){
  if(!['core','full','toolkit'].includes(scope))throw Error('UQA_READINESS_SCOPE');
  const reasons=[];
  const need=scope==='core'?'core':'full';
  if(!receipt||receipt.schema!==rehearsalSchema||receipt.scope!=='synthetic-local-only')
    reasons.push('receipt_schema');
  if(!hash(sourceDigest)||!hash(receipt?.sourceDigest)||receipt.sourceDigest!==sourceDigest)
    reasons.push('source_mismatch');
  if(receipt?.status!=='PASS'||receipt?.problem!==null)reasons.push('rehearsal_not_passed');
  if(!['core','full'].includes(receipt?.mode)||(need==='full'&&receipt.mode!=='full'))
    reasons.push('coverage_scope');
  const rows=Array.isArray(receipt?.results)?receipt.results:[];
  const expected=receipt&&['core','full'].includes(receipt.mode)?scenarioIds(receipt.mode):[];
  if(!expected.length||rows.length!==expected.length||
    new Set(rows.map(r=>r?.id)).size!==rows.length||
    expected.some(id=>!rows.some(r=>r?.id===id))||
    rows.some(r=>!r||!Object.hasOwn(scenarios,r.id)||r.expected!==scenarios[r.id]||
      r.actual!==scenarios[r.id]||r.clean!==true||r.checks!==scenarioChecks[r.id]||
      !hash(r.reportDigest)))reasons.push('scenario_evidence');
  if(requiredChecks.some(k=>receipt?.checks?.[k]!==true))reasons.push('control_evidence');
  if(scope==='toolkit'&&(!packageReceipt||packageReceipt.schema!=='uqa-offline-package-verification/1'||
    packageReceipt.status!=='PASS'||!hash(packageReceipt.archiveSha256)||
    packageReceipt.runtimeDigest!==sourceDigest))reasons.push('package_evidence');
  return {schema:'uqa-local-readiness/1',scope,status:reasons.length?'BLOCKED':'READY',
    reasons,sourceDigest,localArtifactReady:reasons.length===0,
    customerAuthorization:'not_assessed',commercialTerms:'not_assessed',
    independentCertification:'not_performed'};
}
