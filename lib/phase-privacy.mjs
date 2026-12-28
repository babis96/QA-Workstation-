// Text scrubbing is a defense in depth. Binary files and unknown structured
// fields require a separately reviewed export projection.
const sensitive=/^(?:authorization|proxyauthorization|cookie|setcookie|xapikey|apikey|password|passwd|secret|accesstoken|refreshtoken|idtoken|token|clientsecret|sessionid|csrftoken|email|emailaddress|phone|phonenumber|firstname|lastname|fullname|address|streetaddress|postalcode|creditcard|cardnumber|cvv)$/i;
const normalizeKey=value=>String(value??'').replace(/[^a-z0-9]/gi,'').toLowerCase();
const secretKey=value=>sensitive.test(normalizeKey(value));
function decodeEscapes(value){
 let result=value;
 for(let i=0;i<2&&/%[0-9a-f]{2}/i.test(result);i++){
  try{const decoded=decodeURIComponent(result);if(decoded===result)break;result=decoded;}catch{break;}
 }
 return result;
}
export function cleanText(value){
 if(typeof value!=='string')throw Error('INVALID_PRIVATE_TEXT');
 return decodeEscapes(value)
 .replace(/https?:\/\/[^\s<>"']+/gi,raw=>{
  try{
   const url=new URL(raw);
   // Preserve safe URL spelling used in finding identities and history keys.
   if(!url.username&&!url.password&&!url.search&&!url.hash)return raw;
   url.username='';url.password='';url.search='';url.hash='';
   // Query and fragment can contain arbitrary values, including unknown secrets.
   return url.href;
  }catch{return '[REDACTED URL]';}
 })
 .replace(/\b(?:proxy-authorization|authorization|set-cookie|cookie|x-api-key)\s*[:=][^\r\n]*/gi,'[REDACTED]')
 .replace(/(["']?\b(?:password|passwd|secret|client[_-]?secret|api[_-]?key|(?:access[_-]?|refresh[_-]?|id[_-]?)?token|sessionid|csrf[_-]?token|email|phone|first[_-]?name|last[_-]?name|full[_-]?name|address|card[_-]?number|cvv)["']?\s*[:=]\s*)(?:\[REDACTED(?: [A-Z]+)?\][^\s&,;<>}]*|"[^"]*"|'[^']*'|[^\s&,;<>}\]]+)/gi,'$1[REDACTED]')
 .replace(/\b(?:Bearer|Basic)\s+[a-z0-9._~+\/-]+={0,2}/gi,'[REDACTED]')
 .replace(/\beyJ[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+\b/g,'[REDACTED]')
 .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,'[REDACTED EMAIL]')
 .replace(/\b\d{3}-\d{2}-\d{4}\b/g,'[REDACTED]')
 .replace(/\+\d[\d ()-]{7,}\d\b/g,'[REDACTED PHONE]');
}
export function scrub(v){
 if(typeof v==='string')return cleanText(v);
 if(Array.isArray(v))return v.map(scrub);
 if(!v||typeof v!=='object')return v;
 return Object.fromEntries(Object.entries(v).map(([k,x])=>[
  cleanText(k),secretKey(decodeEscapes(k))||(normalizeKey(k)==='value'&&secretKey(decodeEscapes(String(v.name??''))))?'[REDACTED]':scrub(x)
 ]));
}
export function checkScope(obj,scope,required=false){
 for(const k of ['tenantId','orderId','runId']){
  if(typeof scope?.[k]!=='string'||!scope[k]||((required||Object.hasOwn(obj,k))&&obj[k]!==scope[k]))throw Error('EVIDENCE_SCOPE_MISMATCH');
 }
 if(obj.scope)checkScope(obj.scope,scope,true);
}
export function checkEvidence(m,scope,site,runKey){
 if(m.site!==site||m.runKey!==runKey||!Array.isArray(m.items))throw Error('EVIDENCE_SCOPE_MISMATCH');
 checkScope(m,scope,true);
 for(const e of m.items){
  checkScope(e,scope,true);
  if(e.site!==site||e.runKey!==runKey)throw Error('EVIDENCE_SCOPE_MISMATCH');
 }
}
