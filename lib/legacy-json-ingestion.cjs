'use strict';
const {createHash}=require('node:crypto');
const kinds=new Set(['checkout-scope','fixture-render-scope','performance-samples','pricing','slow','manual-notes','browser-evidence']);
function ingestLegacyObject(kind,description){
 if(!kinds.has(kind))throw Error('UNKNOWN_LEGACY_ANNOTATION');
 const bytes=typeof description==='string'?Buffer.from(description):Buffer.isBuffer(description)?description:Buffer.alloc(0);
 const sha256=createHash('sha256').update(bytes).digest('hex');
 const quarantine=reason=>({ok:false,quarantine:{kind,sha256,reason}});
 if(!bytes.length)return quarantine('EMPTY_OR_NON_TEXT');
 if(bytes.length>50000000)return quarantine('SIZE_LIMIT');
 let value;
 try{value=JSON.parse(bytes.toString('utf8'));}catch{return quarantine('INVALID_JSON');}
 if(!value||typeof value!=='object'||Array.isArray(value))return quarantine('OBJECT_REQUIRED');
 return {ok:true,value};
}
function requireLegacyObject(kind,description){
 const result=ingestLegacyObject(kind,description);
 if(!result.ok)throw Error('LEGACY_JSON_QUARANTINED '+JSON.stringify(result.quarantine));
 return result.value;
}
module.exports={ingestLegacyObject,requireLegacyObject};
