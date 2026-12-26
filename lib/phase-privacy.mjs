const sensitive=/^(?:authorization|proxy-authorization|cookie|set-cookie|x-api-key|api[_-]?key|password|passwd|secret|(?:access[_-]?|refresh[_-]?|id[_-]?)token|client_secret|sessionid)$/i;
export function cleanText(value){
 return value.replace(/\b(?:proxy-authorization|authorization|set-cookie|cookie|x-api-key)\s*[:=][^\r\n]*/gi,'[REDACTED]')
 .replace(/(["']?\b(?:password|passwd|secret|client_secret|api[_-]?key|(?:access[_-]?|refresh[_-]?|id[_-]?)token|sessionid)["']?\s*[:=]\s*)(?:"[^"]*"|'[^']*'|[^\s&,;]+)/gi,'$1[REDACTED]')
 .replace(/\bBearer\s+[^\s,;]+/gi,'Bearer [REDACTED]')
 .replace(/(https?:\/\/)[^/\s@]+@/gi,'$1[REDACTED]@');
}
export function scrub(v){
 if(typeof v==='string')return cleanText(v);
 if(Array.isArray(v))return v.map(scrub);
 if(!v||typeof v!=='object')return v;
 return Object.fromEntries(Object.entries(v).map(([k,x])=>[cleanText(k),sensitive.test(k)||(k==='value'&&sensitive.test(v.name))?'[REDACTED]':scrub(x)]));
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
