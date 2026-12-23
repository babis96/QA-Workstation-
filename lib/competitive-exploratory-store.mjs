import fs from 'node:fs';
import path from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import {recordExploratory} from './competitive-exploratory.mjs';
function scopeKey(scope){const fields=['tenantId','orderId','runId'].map(k=>scope?.[k]);if(fields.some(v=>typeof v!=='string'||!v.trim()||v.length>128))throw Error('INVALID_EXPLORATORY_SCOPE');return createHash('sha256').update(JSON.stringify(fields)).digest('hex');}
export function saveExploratory(root,scope,input){
 const dir=privatePath.assertPrivatePath(path.resolve(root,scopeKey(scope)));
 fs.mkdirSync(dir,{recursive:true,mode:0o700});privatePath.assertPrivatePath(dir);
 const record=recordExploratory(input);const id=randomUUID();
 const file=privatePath.assertPrivatePath(path.join(dir,id+'.json'));
 fs.writeFileSync(file,JSON.stringify({id,scopeKey:scopeKey(scope),record}),{flag:'wx',mode:0o600});return id;
}
export function loadExploratory(root,scope){
 const key=scopeKey(scope),dir=privatePath.assertPrivatePath(path.resolve(root,key));
 if(!fs.existsSync(dir))return [];
 return fs.readdirSync(dir).filter(n=>/^[a-f0-9-]{36}\.json$/.test(n)).sort().map(n=>{
 const file=privatePath.assertPrivatePath(path.join(dir,n));if(fs.statSync(file).size>50000)throw Error('EXPLORATORY_RECORD_TOO_LARGE');
 const row=JSON.parse(fs.readFileSync(file,'utf8'));if(row.scopeKey!==key||row.id+'.json'!==n)throw Error('EXPLORATORY_SCOPE_MISMATCH');
 return {id:row.id,...recordExploratory(row.record)};
 });
}
