import path from 'node:path';
import {createHash} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import delivery from './qbe-delivery.cjs';
import {readPrivateBytes} from './private-record-store.mjs';
import {verifySignedFixtureCapture} from './scoped-evidence.mjs';
import packageAttestation from './signed-package-attestation.cjs';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const validScope=s=>s&&Object.keys(s).sort().join(',')==='orderId,runId,tenantId'&&
 ['tenantId','orderId','runId'].every(k=>id(s[k]));

// The expected package digest and trusted keys come from outside the package.
export function verifySignedFixturePackage(directory,{expectedScope,expectedPackageDigest,evidenceTrust,requirePackageAttestation=false}={}){
 if(!validScope(expectedScope)||!digest(expectedPackageDigest)||!evidenceTrust||
  evidenceTrust.tenantId!==expectedScope.tenantId||!(evidenceTrust.trustedKeys instanceof Map)||
  !evidenceTrust.trustedKeys.size||!Number.isSafeInteger(evidenceTrust.maxAgeMs)||evidenceTrust.maxAgeMs<0)
  throw Error('SIGNED_EVIDENCE_TRUST_REQUIRED');
 const actual=delivery.inspectPackage(directory);
 if(actual!==expectedPackageDigest)throw Error('SIGNED_PACKAGE_DIGEST_MISMATCH');
 const bytes=readPrivateBytes(path.join(directory,'receipt.json'),16000000);
 if(sha(bytes)!==actual)throw Error('SIGNED_PACKAGE_CHANGED');
 const manifest=JSON.parse(bytes.toString('utf8'));
 if(!isDeepStrictEqual(manifest.scope,expectedScope)||
  !(requirePackageAttestation?manifest.signedEvidencePolicy==='ed25519-v2':
   ['ed25519-v1','ed25519-v2'].includes(manifest.signedEvidencePolicy))||
  !Array.isArray(manifest.captureProvenance)||!Array.isArray(manifest.signedCaptureReceipts)||
  manifest.captureProvenance.length!==manifest.signedCaptureReceipts.length)
  throw Error('SIGNED_PACKAGE_SCOPE_MISMATCH');
 if(manifest.signedEvidencePolicy==='ed25519-v2'){
  if(!bytes.equals(Buffer.from(JSON.stringify(manifest,null,2))))throw Error('SIGNED_PACKAGE_MANIFEST_ENCODING');
  packageAttestation.verifyPackageAttestation(manifest,{expectedScope,trust:evidenceTrust});
  const bindings=manifest.oracleBindings;
  if(!Array.isArray(bindings)||bindings.length>10||!Array.isArray(manifest.businessCases)||
  new Set(bindings.map(b=>b?.id)).size!==bindings.length||
  bindings.some(b=>!b||Object.keys(b).sort().join(',')!=='digest,id,reference,revision'||
   !id(b.id)||!id(b.reference)||!Number.isSafeInteger(b.revision)||b.revision<1||!digest(b.digest))||
  JSON.stringify(bindings.map(b=>b.id))!==JSON.stringify(manifest.businessCases)||
  delivery.canonicalScopeDigest({bindings})!==manifest.oracleDigest)
   throw Error('SIGNED_PACKAGE_ORACLE_MISMATCH');
 }else if(Object.hasOwn(manifest,'signedPackageReceipt')||Object.hasOwn(manifest,'oracleBindings'))
  throw Error('SIGNED_PACKAGE_POLICY_DOWNGRADE');
 const receipts=new Map();
 for(const receipt of manifest.signedCaptureReceipts){
  const findingId=receipt?.record?.findingId;
  if(!digest(findingId)||receipts.has(findingId))throw Error('SIGNED_PACKAGE_RECEIPT_INVALID');
  receipts.set(findingId,receipt);
 }
 const seen=new Set();
 for(const expected of manifest.captureProvenance){
  if(!digest(expected?.findingId)||!digest(expected.sha256)||seen.has(expected.findingId)||
   !isDeepStrictEqual(expected.scope,expectedScope)||!receipts.has(expected.findingId))
   throw Error('SIGNED_PACKAGE_RECEIPT_INVALID');
  seen.add(expected.findingId);
  const png=readPrivateBytes(path.join(directory,'evidence-'+expected.sha256+'.png'),16000000);
  verifySignedFixtureCapture(png,receipts.get(expected.findingId),expected,evidenceTrust);
 }
 if(delivery.inspectPackage(directory)!==actual)throw Error('SIGNED_PACKAGE_CHANGED');
 return {status:'PASS',packageDigest:actual,scope:expectedScope,captures:seen.size};
}
