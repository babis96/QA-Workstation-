import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import privatePath from './qbe-private-path.cjs';
import {inspectExportPrivacy} from '../dashboard/privacy-guard.mjs';
import {cleanText,scrub} from './phase-privacy.mjs';

export function assertClientArtifactText(text){
 if(typeof text!=='string'||text.length>16000000)throw Error('CLIENT_ARTIFACT_TEXT_INVALID');
 // A redacted assignment may be followed by other visible words on the same
 // line after HTML whitespace collapse. Remove only the explicit masked pair.
 const normalized=text.replace(/\b(?:proxy-authorization|authorization|set-cookie|cookie|x-api-key|api[_-]?key|client[_-]?secret|password|passwd|secret|access[_-]?token|refresh[_-]?token|id[_-]?token|sessionid|token)\s*[:=]\s*(?:\[REDACTED(?: [A-Z]+)?\]|<redacted>|\*{3,})(?=$|[\s,;}])/gi,'[REDACTED]');
 const scan=inspectExportPrivacy(normalized);
 const personal=/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|\b\d{3}-\d{2}-\d{4}\b|\+\d[\d ()-]{7,}\d\b/i.test(text);
 const tokens=/\b(?:token|session[_-]?id|csrf[_-]?token)\s*[:=]\s*(?!\[redacted\]|<redacted>|\*{3,})[^\s,;}]+|\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/i.test(text);
 const findings=[...scan.findings,...(personal?['PERSONAL_DATA']:[]),...(tokens?['TOKEN_OR_JWT']:[])];
 if(findings.length)throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED '+findings.join(','));
 return true;
}
export function assertClientPdfPrivacy(bytes){
 if(!Buffer.isBuffer(bytes)||bytes.length<5||bytes.length>50000000||bytes.subarray(0,5).toString()!=='%PDF-')
  throw Error('CLIENT_ARTIFACT_PDF_INVALID');
 let text;
 try{text=execFileSync('pdftotext',['-raw','-','-'],{input:bytes,encoding:'utf8',timeout:20000,maxBuffer:16000000,stdio:['pipe','pipe','pipe']});}
 catch{throw Error('CLIENT_ARTIFACT_PDF_TEXT_UNAVAILABLE');}
 return assertClientArtifactText(text);
}

export function assertClientDeliveryPdfs(directory,manifest){
 const names=Object.keys(manifest?.files||{}).filter(name=>name.endsWith('.pdf'));
 if(!names.includes('report.pdf')||names.some(name=>!(/^(?:report|premium-(?:el|en))\.pdf$/).test(name)))
  throw Error('CLIENT_ARTIFACT_PDF_INVALID');
 for(const name of names){
  const file=privatePath.assertPrivatePath(path.join(directory,name));
  const stat=fs.lstatSync(file);
  if(!stat.isFile()||stat.nlink!==1||stat.size>50000000)throw Error('CLIENT_ARTIFACT_PDF_INVALID');
  assertClientPdfPrivacy(fs.readFileSync(file));
 }
 return true;
}

// Structured exports are checked field by field so escaped JSON cannot hide
// credentials, personal information or secret-bearing URL components.
export function assertClientArtifactValues(value){
 let count=0;
 function visit(item,depth){
  if(depth>32||++count>100000)throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED STRUCTURE_LIMIT');
  if(typeof item==='string'){
   assertClientArtifactText(item);
   let decoded=item;
   for(let i=0;i<2&&/%[0-9a-f]{2}/i.test(decoded);i++){
    try{const next=decodeURIComponent(decoded);if(next===decoded)break;decoded=next;}catch{break;}
   }
   assertClientArtifactText(decoded);
   if(cleanText(decoded).includes('[REDACTED')&&!decoded.includes('[REDACTED'))
    throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_TEXT');
   for(const match of decoded.matchAll(/https?:\/\/[^\s<>"']+/gi)){
    let url;try{url=new URL(match[0]);}catch{throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED URL');}
    if(url.username||url.password||url.search||url.hash)
     throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED URL');
   }
   return;
  }
  if(!item||typeof item!=='object')return;
  if(typeof item.name==='string'&&typeof item.value==='string'&&item.value!=='[REDACTED]'&&scrub({name:item.name,value:item.value}).value==='[REDACTED]')
   throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_FIELD');
  for(const [key,nested] of Object.entries(item)){
   assertClientArtifactText(key);
   if(typeof nested==='string'&&nested!=='[REDACTED]'&&Object.values(scrub({[key]:nested}))[0]==='[REDACTED]')
    throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_FIELD');
   visit(nested,depth+1);
  }
 }
 visit(value,0);return true;
}
