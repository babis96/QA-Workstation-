#!/usr/bin/env node
import path from 'node:path';
import {parseArgs} from 'node:util';
import privatePath from '../lib/qbe-private-path.cjs';
import {readPrivateBytes,readPrivateJson} from '../lib/private-record-store.mjs';
import {requirePrivateOutputDirectory} from '../lib/legacy-private-output.mjs';
import {exportSignedTraceSummary} from '../lib/private-trace-summary.mjs';

try{
 const {values}=parseArgs({options:{trace:{type:'string'},receipt:{type:'string'},
  trust:{type:'string'},out:{type:'string'}}});
 if(['trace','receipt','trust','out'].some(k=>typeof values[k]!=='string'||!path.isAbsolute(values[k])))
  throw Error('TRACE_INPUT_REQUIRED');
 const root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT;
 requirePrivateOutputDirectory(root,{root});
 if(path.dirname(values.out)!==root)throw Error('TRACE_OUTPUT_INVALID');
 for(const file of [values.trace,values.receipt])
  requirePrivateOutputDirectory(path.dirname(file),{root:path.dirname(file)});
 const policy=privatePath.readPrivateTrustJson(values.trust);
 if(!Array.isArray(policy.keys)||!policy.keys.length||policy.keys.length>32||
  policy.keys.some(k=>!k||typeof k.signerId!=='string'||typeof k.publicKey!=='string')||
  new Set(policy.keys.map(k=>k.signerId)).size!==policy.keys.length)throw Error('TRACE_TRUST_REQUIRED');
 const trust={tenantId:policy.tenantId,expected:policy.expected,maxAgeMs:policy.maxAgeMs,
  trustedKeys:new Map(policy.keys.map(k=>[k.signerId,k.publicKey]))};
 exportSignedTraceSummary(values.out,readPrivateBytes(values.trace,16000000),
  readPrivateJson(values.receipt,65536),trust,{root});
 console.log('TRACE_SUMMARY_CREATED');
}catch{console.error('TRACE_REVIEW_REQUIRED');process.exitCode=2;}
