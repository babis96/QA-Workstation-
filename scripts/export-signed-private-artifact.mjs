#!/usr/bin/env node
import path from 'node:path';
import {parseArgs} from 'node:util';
import privatePath from '../lib/qbe-private-path.cjs';
import {readPrivateBytes,readPrivateJson} from '../lib/private-record-store.mjs';
import {requirePrivateOutputDirectory} from '../lib/legacy-private-output.mjs';
import {exportPrivateArtifact} from '../lib/signed-private-artifact.mjs';

try{
 const {values}=parseArgs({options:{input:{type:'string'},receipt:{type:'string'},trust:{type:'string'},out:{type:'string'}}});
 if(['input','receipt','trust','out'].some(k=>typeof values[k]!=='string'||!path.isAbsolute(values[k])))
  throw Error('PRIVATE_ARTIFACT_INPUT_REQUIRED');
 const root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT;
 requirePrivateOutputDirectory(root,{root});
 if(path.dirname(values.out)!==root)throw Error('PRIVATE_ARTIFACT_OUTPUT_DENIED');
 for(const file of [values.input,values.receipt])requirePrivateOutputDirectory(path.dirname(file),{root:path.dirname(file)});
 const policy=privatePath.readPrivateTrustJson(values.trust);
 if(!Array.isArray(policy.keys)||!policy.keys.length||policy.keys.length>32||
  policy.keys.some(k=>!k||typeof k.signerId!=='string'||typeof k.publicKey!=='string')||
  new Set(policy.keys.map(k=>k.signerId)).size!==policy.keys.length)throw Error('PRIVATE_ARTIFACT_TRUST_REQUIRED');
 const trust={tenantId:policy.tenantId,expected:policy.expected,maxAgeMs:policy.maxAgeMs,
  trustedKeys:new Map(policy.keys.map(k=>[k.signerId,k.publicKey]))};
 exportPrivateArtifact(values.out,readPrivateBytes(values.input,16000000),
  readPrivateJson(values.receipt,65536),trust,{root});
 console.log('PRIVATE_ARTIFACT_EXPORTED');
}catch{console.error('PRIVATE_ARTIFACT_REVIEW_REQUIRED');process.exitCode=2;}
