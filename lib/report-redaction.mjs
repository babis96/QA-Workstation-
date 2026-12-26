const sensitiveKey=/^(?:authorization|proxy-authorization|cookie|set-cookie|x-api-key|api[_-]?key|password|passwd|secret|(?:access[_-]?|refresh[_-]?|id[_-]?)token|client_secret|sessionid)$/i;

export function redactText(value){
 return String(value).replace(/\b(?:proxy-authorization|authorization|set-cookie|cookie|x-api-key)\s*[:=][^\r\n]*/gi,'[REDACTED]')
  .replace(/(["']?\b(?:password|passwd|secret|client_secret|api[_-]?key|(?:access[_-]?|refresh[_-]?|id[_-]?)token|sessionid)["']?\s*[:=]\s*)(?:"[^"]*"|'[^']*'|[^\s&,;]+)/gi,'$1[REDACTED]')
  .replace(/\bBearer\s+[^\s,;]+/gi,'Bearer [REDACTED]')
  .replace(/(https?:\/\/)[^/\s@]+@/gi,'$1[REDACTED]@');
}

export function redactReport(value){
 if(typeof value==='string')return redactText(value);
 if(Array.isArray(value))return value.map(redactReport);
 if(!value||typeof value!=='object')return value;
 return Object.fromEntries(Object.entries(value).map(([key,item])=>[
  redactText(key),
  sensitiveKey.test(key)||(key==='value'&&sensitiveKey.test(value.name))?'[REDACTED]':redactReport(item)
 ]));
}
