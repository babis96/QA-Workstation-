import fs from 'node:fs';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import {loadExploratory} from './competitive-exploratory-store.mjs';
const hash=b=>createHash('sha256').update(b).digest('hex');
const guard=privatePath.assertPrivatePath;
function directory(root,scope,recordId){
 if(!path.isAbsolute(root)||!loadExploratory(root,scope).some(r=>r.id===recordId))throw Error('EVIDENCE_RECORD_NOT_FOUND');
 const key=hash(JSON.stringify(['tenantId','orderId','runId'].map(k=>scope[k])));
 return guard(path.join(root,key,'evidence',recordId));
}
export function saveScreenshot(root,scope,recordId,bytes){
 if(!Buffer.isBuffer(bytes)||bytes.length<24||bytes.length>5*1024*1024||!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||bytes.toString('ascii',12,16)!=='IHDR')throw Error('INVALID_PNG_EVIDENCE');
 const dir=directory(root,scope,recordId);fs.mkdirSync(dir,{recursive:true,mode:0o700});guard(dir);
 const id=randomUUID(),sha256=hash(bytes),file=guard(path.join(dir,id+'.png'));
 fs.writeFileSync(file,bytes,{flag:'wx',mode:0o600});
 const meta={id,recordId,sha256,bytes:bytes.length,mime:'image/png',source:'operator-uploaded',independentlyVerified:false};
 try{fs.writeFileSync(guard(path.join(dir,id+'.json')),JSON.stringify(meta),{flag:'wx',mode:0o600});}
 catch(e){fs.unlinkSync(file);throw e;}
 return meta;
}
export function readScreenshot(root,scope,recordId,id){
 if(typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id))throw Error('INVALID_EVIDENCE_ID');
 const dir=directory(root,scope,recordId);
 const meta=JSON.parse(fs.readFileSync(guard(path.join(dir,id+'.json')),'utf8'));
 const file=guard(path.join(dir,id+'.png'));
 if(fs.statSync(file).size>5*1024*1024)throw Error('EVIDENCE_TOO_LARGE');
 const bytes=fs.readFileSync(file);
 if(meta.id!==id||meta.recordId!==recordId||meta.sha256!==hash(bytes)||meta.bytes!==bytes.length)throw Error('EVIDENCE_INTEGRITY_FAILED');
 return {meta,bytes};
}

export function listVerifiedScreenshots(root,scope,recordId){
 const dir=directory(root,scope,recordId);
 if(!fs.existsSync(dir))return [];
 return fs.readdirSync(dir).filter(n=>/^[a-f0-9-]{36}\.json$/.test(n)).sort().map(n=>readScreenshot(root,scope,recordId,n.slice(0,-5)).meta);
}
