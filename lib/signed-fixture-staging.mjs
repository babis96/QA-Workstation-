import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {assertFixtureAuditIntegrity,stageDelivery,reviewDelivery,publishDelivery,recoverPublication,runRetest} from './phase-eh-service.mjs';
import {validateFixtureOracle} from './fixture-business-oracle.mjs';
import {readPrivateBytes,writePrivateBytes} from './private-record-store.mjs';
import {verifySignedFixturePackage} from './signed-fixture-package.mjs';
import attestation from './signed-package-attestation.cjs';
import delivery from './qbe-delivery.cjs';
import privatePath from './qbe-private-path.cjs';

// This opt-in path seals the complete local fixture package. Human review
// remains a separate operation bound to the resulting package digest.
export async function stageAttestedFixtureDelivery(audit,{cases,evidenceSigner,evidenceTrust,...options}={}){
 assertFixtureAuditIntegrity(audit);
 if(!audit.evidenceSigningRequired||!evidenceSigner||!evidenceTrust)throw Error('SIGNED_EVIDENCE_REQUIRED');
 if(!Array.isArray(cases)||!cases.length||cases.length>10)throw Error('SIGNED_PACKAGE_ORACLE_MISMATCH');
 const bindings=cases.filter(c=>c.business).map(c=>({id:c.id,...validateFixtureOracle(c.business)}));
 if(JSON.stringify(bindings.map(b=>b.id))!==JSON.stringify(audit.businessCases)||
  delivery.canonicalScopeDigest({bindings})!==audit.oracleDigest)throw Error('SIGNED_PACKAGE_ORACLE_MISMATCH');
 const staged=await stageDelivery(audit,{...options,requireSignedEvidence:true,evidenceTrust});
 const dir=privatePath.assertPrivatePath(staged.directory);
 const temp=path.join(dir,'.attestation-'+randomUUID()+'.tmp');
 try{
  const receiptPath=path.join(dir,'receipt.json');
  const bytes=readPrivateBytes(receiptPath,16000000);
  if(delivery.inspectPackage(dir)!==staged.digest)throw Error('SIGNED_PACKAGE_CHANGED');
  const manifest=JSON.parse(bytes.toString('utf8'));
  if(manifest.signedEvidencePolicy!=='ed25519-v1')throw Error('SIGNED_PACKAGE_POLICY_DOWNGRADE');
  manifest.signedEvidencePolicy='ed25519-v2';
  manifest.oracleBindings=bindings;
  manifest.signedPackageReceipt=attestation.sealPackageAttestation(manifest,evidenceSigner);
  attestation.verifyPackageAttestation(manifest,{expectedScope:audit.scope,trust:evidenceTrust});
  writePrivateBytes(temp,Buffer.from(JSON.stringify(manifest,null,2)),16000000);
  fs.renameSync(temp,receiptPath);
  const parent=fs.openSync(dir,fs.constants.O_RDONLY);
  try{fs.fsyncSync(parent);}finally{fs.closeSync(parent);}
  const digest=delivery.inspectPackage(dir);
  verifySignedFixturePackage(dir,{expectedScope:audit.scope,expectedPackageDigest:digest,evidenceTrust,requirePackageAttestation:true});
  return {...staged,digest};
 }catch(error){
  fs.rmSync(dir,{recursive:true,force:true});
  throw error;
 }
}

export function reviewAttestedFixtureDelivery(options){
 const {scope,pending,evidenceTrust,proof}=options;
 verifySignedFixturePackage(pending,{expectedScope:scope,expectedPackageDigest:proof?.payload?.digest,
  evidenceTrust,requirePackageAttestation:true});
 return reviewDelivery({...options,requireSignedEvidence:true,requirePackageAttestation:true});
}

export function publishAttestedFixtureDelivery(options){
 const {scope,pending,evidenceTrust,expectedPackageDigest}=options;
 verifySignedFixturePackage(pending,{expectedScope:scope,expectedPackageDigest,evidenceTrust,requirePackageAttestation:true});
 return publishDelivery({...options,requireSignedEvidence:true,requirePackageAttestation:true});
}

// Recovery and retest must enforce the same policy at the point of use.
// Callers cannot downgrade these wrappers by overriding an option.
export function recoverAttestedFixturePublication(options){
 return recoverPublication({...options,requireSignedEvidence:true,requirePackageAttestation:true});
}
export function runAttestedFixtureRetest(options){
 return runRetest({...options,requireSignedEvidence:true,requirePackageAttestation:true});
}
