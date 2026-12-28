import fs from 'node:fs';
import path from 'node:path';
import {digest,sourceDigest,verifySuiteTap} from './product-gate-verifier.mjs';
import {readProductGateOutput} from './product-gate-output.mjs';
const hash=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
export function verifyProductAttestation({root,directory,manifestSha,sourceSha,receiptSha}={}){
 if(!root||!directory||![manifestSha,sourceSha,receiptSha].every(hash))throw Error('TRUST_ANCHORS_REQUIRED');
 const manifestBytes=fs.readFileSync(path.join(root,'config/product-mandatory-gates.json'));
 if(digest(manifestBytes)!==manifestSha||sourceDigest(root)!==sourceSha)throw Error('PRODUCT_SOURCE_MISMATCH');
 const receiptBytes=readProductGateOutput(directory,'receipt.json');
 if(digest(receiptBytes)!==receiptSha)throw Error('PRODUCT_RECEIPT_MISMATCH');
 const manifest=JSON.parse(manifestBytes),receipt=JSON.parse(receiptBytes);
 if(manifest.version!==1||receipt.version!==1||receipt.scope!==manifest.scope||
  receipt.manifestSha!==manifestSha||receipt.sourceSha!==sourceSha||
  !Array.isArray(receipt.reports)||receipt.reports.length!==manifest.suites.length||
  new Set(manifest.suites.map(s=>s.file)).size!==manifest.suites.length)throw Error('PRODUCT_RECEIPT_INVALID');
 for(const [index,suite] of manifest.suites.entries()){
  const report=receipt.reports[index];
  if(!report||report.file!==suite.file)throw Error('PRODUCT_SUITE_MISMATCH');
  const tap=readProductGateOutput(directory,index+'.tap'),stderr=readProductGateOutput(directory,index+'.stderr');
  if(digest(tap)!==report.tapSha256||digest(stderr)!==report.stderrSha256)throw Error('PRODUCT_OUTPUT_MISMATCH');
  const names=verifySuiteTap(tap.toString(),suite.requiredNames);
  if(JSON.stringify(names)!==JSON.stringify(report.names))throw Error('PRODUCT_NAMES_MISMATCH');
 }
 return {status:'VERIFIED_LOCAL',localDecision:'GO',releaseAuthorized:false,suites:manifest.suites.length};
}
// Missing or invalid independent anchors never produce a release decision.
export function productGateDecision(env=process.env,root=process.cwd()){
 if(!env.PRODUCT_GATE_DIRECTORY||!env.PRODUCT_MANIFEST_SHA||!env.PRODUCT_SOURCE_SHA||!env.PRODUCT_RECEIPT_SHA)
  return {status:'INCOMPLETE',localDecision:'NO_GO',releaseAuthorized:false,reason:'TRUSTED_EVIDENCE_REQUIRED'};
 try{return verifyProductAttestation({root,directory:env.PRODUCT_GATE_DIRECTORY,
  manifestSha:env.PRODUCT_MANIFEST_SHA,sourceSha:env.PRODUCT_SOURCE_SHA,receiptSha:env.PRODUCT_RECEIPT_SHA});}
 catch{return {status:'INCOMPLETE',localDecision:'NO_GO',releaseAuthorized:false,reason:'EVIDENCE_INVALID'};}
}
