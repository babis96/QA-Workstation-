import {createHash} from 'node:crypto';
const hash=s=>createHash('sha256').update(s).digest('hex');
export function evidenceBundle({runKey,site,entries,secrets=[]}){
 if(!/^[a-f0-9]{64}$/.test(runKey)||typeof site!=='string'||!site.trim()||!Array.isArray(entries)||!Array.isArray(secrets)||secrets.some(s=>typeof s!=='string'||!s.length))throw Error('INVALID_EVIDENCE_SCOPE');
 const seen=new Set();
 const items=entries.map(e=>{
 if(!e||typeof e.id!=='string'||!e.id||seen.has(e.id)||typeof e.findingId!=='string'||!e.findingId||e.runKey!==runKey||e.site!==site||typeof e.text!=='string'||e.text.length>1000000)throw Error('INVALID_EVIDENCE_ENTRY');
 seen.add(e.id);
 let body=e.text;
 for(const secret of [...secrets].sort((a,b)=>b.length-a.length))body=body.split(secret).join('[REDACTED]');
 body=body.replace(/(authorization\s*[:=]\s*)(?:bearer\s+)?[^\r\n]+/gi,'$1[REDACTED]').replace(/((?:token|password|api[_-]?key)\s*[:=]\s*)[^\s&,;]+/gi,'$1[REDACTED]');
 return {id:e.id,findingId:e.findingId,kind:'text',body,sha256:hash(body)};
 });
 return {version:1,site,runKey,items};
}
