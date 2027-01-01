'use strict';
const {createHash}=require('node:crypto');
const metrics=['lcp','cls','ttfb'];
const canonical=v=>v===null||typeof v!=='object'?JSON.stringify(v):
 Array.isArray(v)?'['+v.map(canonical).join(',')+']':
 '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}';
function normalizeLabSample(s){
 if(!s||s.measurementType!=='lab'||s.fieldData!==false||
  !['chromium','firefox','webkit'].includes(s.engine)||typeof s.browser!=='string'||!s.browser||
  ![3,5,7].includes(s.n)||!Array.isArray(s.runs)||s.runs.length!==s.n||
  typeof s.origin!=='string'||typeof s.target!=='string'||typeof s.project!=='string'||
  !s.config||typeof s.config!=='object'||Array.isArray(s.config))throw Error('INVALID_LAB_SAMPLE');
 let url;
 try{url=new URL(s.origin);}catch{throw Error('INVALID_LAB_SAMPLE');}
 if(url.origin!==s.origin||!['http:','https:'].includes(url.protocol)||!s.target.startsWith('/')||
  s.target.startsWith('//'))throw Error('INVALID_LAB_SAMPLE');
 const allowedConfig=['viewport','userAgent','deviceScaleFactor','isMobile','hasTouch','authDigest'];
 if(Object.keys(s.config).some(k=>!allowedConfig.includes(k))||
  (s.config.authDigest!=null&&!/^[a-f0-9]{64}$/.test(s.config.authDigest))||
  (s.targetQueryDigest!=null&&!/^[a-f0-9]{64}$/.test(s.targetQueryDigest))||/[?#]/.test(s.target))
  throw Error('INVALID_LAB_SAMPLE');
 const medians={},thresholds={};
 for(const k of metrics){
  const values=s.runs.map(r=>r?.[k]),limit=s.thresholds?.[k];
  if(values.some(v=>!Number.isFinite(v)||v<0||(k!=='cls'&&v===0))||!Number.isFinite(limit)||limit<=0)throw Error('INVALID_LAB_METRIC');
  values.sort((a,b)=>a-b);medians[k]=values[values.length>>1];thresholds[k]=limit;
  if(s.medians&&s.medians[k]!==medians[k])throw Error('LAB_MEDIAN_MISMATCH');
 }
 const conditions={site:s.site,client:s.client??null,environment:s.environment??null,origin:s.origin,
  target:s.target,targetQueryDigest:s.targetQueryDigest??null,engine:s.engine,browser:s.browser,project:s.project,config:s.config,n:s.n,thresholds,
  measurementType:'lab',fieldData:false};
 const key=createHash('sha256').update(canonical(conditions)).digest('hex');
 return {key,...conditions,runs:s.runs.map(r=>Object.fromEntries(metrics.map(k=>[k,r[k]]))),medians};
}
function compareLabSamples(previous,current){
 if(!previous||previous.key!==current.key||previous.status!=='expected'||current.status!=='expected')
  return {reason:'No successful measurement with identical lab conditions'};
 return {delta:Object.fromEntries(metrics.map(k=>[k,current.medians[k]-previous.medians[k]]))};
}
module.exports={normalizeLabSample,compareLabSamples};
