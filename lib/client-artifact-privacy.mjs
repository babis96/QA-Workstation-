import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import privatePath from './qbe-private-path.cjs';
import {inspectExportPrivacy} from '../dashboard/privacy-guard.mjs';
import {cleanText} from './phase-privacy.mjs';
import {inspectClientPdfStructure} from './client-pdf-structure.mjs';

export function assertClientArtifactText(text){
 if(typeof text!=='string'||text.length>16000000)throw Error('CLIENT_ARTIFACT_TEXT_INVALID');
 // A redacted assignment may be followed by other visible words on the same
 // line after HTML whitespace collapse. Remove only the explicit masked pair.
 const normalized=text.replace(/\b(?:proxy-authorization|authorization|set-cookie|cookie|x-api-key|api[_-]?key|client[_-]?secret|password|passwd|secret|access[_-]?token|refresh[_-]?token|id[_-]?token|sessionid|token)\s*[:=]\s*(?:\[REDACTED(?: [A-Z]+)?\]|<redacted>|\*{3,})(?=$|[\s,;}])/gi,'[REDACTED]');
 const scan=inspectExportPrivacy(normalized);
 const personal=/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|\b\d{3}-\d{2}-\d{4}\b|\+\d[\d ()-]{7,}\d\b/i.test(text);
 const tokens=/\b(?:token|session[_-]?id|csrf[_-]?token)\s*[:=]\s*(?!\[redacted\]|<redacted>|\*{3,})[^\s,;}]+|\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/i.test(text);
 const findings=[...scan.findings,...privateUrlFindings(text),...(personal?['PERSONAL_DATA']:[]),...(tokens?['TOKEN_OR_JWT']:[])];
 if(findings.length)throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED '+findings.join(','));
 return true;
}
export function assertClientPdfPrivacy(bytes){
 if(!Buffer.isBuffer(bytes)||bytes.length<5||bytes.length>50000000||bytes.subarray(0,5).toString()!=='%PDF-')
  throw Error('CLIENT_ARTIFACT_PDF_INVALID');
 let text;
 try{text=execFileSync('pdftotext',['-raw','-','-'],{input:bytes,encoding:'utf8',timeout:20000,maxBuffer:16000000,stdio:['pipe','pipe','pipe']});}
 catch{throw Error('CLIENT_ARTIFACT_PDF_TEXT_UNAVAILABLE');}
 const structure=inspectClientPdfStructure(bytes);
 assertClientArtifactValues(structure);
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

// Check JSON values after decoding field names and values. Unknown containers are
// traversed too, so a private field cannot be hidden behind a header array.
function decodePrivateText(value){
 let decoded=value;
 for(let i=0;i<4&&/%[0-9a-f]{2}/i.test(decoded);i++){
  try{const next=decodeURIComponent(decoded);if(next===decoded)break;decoded=next;}
  catch{throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED ENCODING');}
 }
 if(/%[0-9a-f]{2}/i.test(decoded))throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED ENCODING');
 return decoded;
}
function privateField(key){
 const normalized=decodePrivateText(key).replace(/[^a-z0-9]/gi,'').toLowerCase();
 return /^(?:(?:proxy)?authorization|(?:set)?cookies?|cookiejar|browsercookies|storagestate|localstorage|sessionstorage|(?:x)?apikey|clientsecret|password|passwd|secret|(?:access|refresh|id|csrf)?token|sessionid|(?:customer|billing|shipping|contact)name|(?:customer|billing|shipping|contact)?(?:email|emailaddress|phone|phonenumber|firstname|lastname|fullname|givenname|familyname|address|streetaddress|postalcode|dateofbirth)|(?:credit)?cardnumber|cvv|ssn)$/.test(normalized);
}
function redactedValue(value){
 return value===null||(typeof value==='string'&&/^\[REDACTED(?: [A-Z]+)?\]$/.test(value));
}
export function assertClientArtifactValues(value){
 let count=0;
 function visit(item,depth){
  if(depth>32||++count>100000)throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED STRUCTURE_LIMIT');
  if(typeof item==='string'){
   assertClientArtifactText(item);
   const decoded=decodePrivateText(item);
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
  if(item===undefined||item===null||typeof item==='boolean'||(typeof item==='number'&&Number.isFinite(item)))return;
  if(!item||typeof item!=='object'||
   (!Array.isArray(item)&&![Object.prototype,null].includes(Object.getPrototypeOf(item))))
   throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED STRUCTURE');
  if(!Array.isArray(item)&&Object.hasOwn(item,'value')){
   const label=[item.name,item.key,item.header].find(v=>typeof v==='string'&&privateField(v));
   if(label&&!redactedValue(item.value))throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_FIELD');
  }
  for(const [key,nested] of Object.entries(item)){
   assertClientArtifactText(key);
   if(!Array.isArray(item)&&privateField(key)&&!redactedValue(nested))
    throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_FIELD');
   // HTTP libraries also represent headers as [name, value] pairs.
   const normalized=decodePrivateText(key).replace(/[^a-z0-9]/gi,'').toLowerCase();
   if(!Array.isArray(item)&&/^(?:(?:request|response|http|raw)?headers)$/.test(normalized)&&Array.isArray(nested)){
    if(nested.some(value=>typeof value==='string')){
     if(!nested.every(value=>typeof value==='string')||nested.length%2)
      throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_HEADER');
     for(let i=0;i<nested.length;i+=2)
      if(privateField(nested[i])&&!redactedValue(nested[i+1]))
       throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_HEADER');
    }
    for(const pair of nested){
     if(Array.isArray(pair)){
      if(pair.length!==2||typeof pair[0]!=='string'||privateField(pair[0])&&!redactedValue(pair[1]))
       throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_HEADER');
     }else if(typeof pair!=='string'&&(!pair||typeof pair!=='object'||
      !['name','key','header'].some(k=>typeof pair[k]==='string')||!Object.hasOwn(pair,'value')||
      Object.keys(pair).some(k=>!['name','key','header','value'].includes(k))))
      throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PRIVATE_HEADER');
    }
   }
   visit(nested,depth+1);
  }
 }
 visit(value,0);return true;
}

 // Visible text and PDF text can contain URLs without a structured field.
 // Decode each URL-like token before checking its authority and parameters.
 function privateUrlFindings(text){
  const findings=new Set();
  for(const token of text.split(/\s+/)){
   if(!/https?:\/\//i.test(token)&&!/%(?:25)*3a/i.test(token))continue;
   const decoded=decodePrivateText(token);
   const start=decoded.search(/https?:\/\//i);
   if(start<0)continue;
   const candidate=decoded.slice(start).split(/[<>"']/)[0];
   if(/[?#\u0000-\u001f]/.test(candidate)){findings.add('URL_PARAMETERS');continue;}
   const address=candidate.split(/\s/)[0].replace(/[.,;:!)}\]]+$/,'');
   try{
    const url=new URL(address);
    if(url.username||url.password)findings.add('URL_CREDENTIALS');
   }catch{findings.add('URL_ENCODING');}
  }
  return [...findings];
 }
