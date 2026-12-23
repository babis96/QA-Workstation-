import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
const slug=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(s);
function directory(root,scope){
 if(!path.isAbsolute(root)||!slug(scope?.tenantId)||!slug(scope?.orderId))throw Error('INVALID_RETEST_SCOPE');
 return privatePath.assertPrivatePath(path.join(root,hash(JSON.stringify([scope.tenantId,scope.orderId]))));
}
function normalize(rows){
 if(!Array.isArray(rows)||rows.length>10000)throw Error('INVALID_RETEST_ROWS');
 const map=new Map();
 for(const r of rows){
 if(!slug(r?.caseId)||!['chromium','firefox','webkit','manual','api'].includes(r.browser)||!['passed','failed','blocked','skipped','untested'].includes(r.status))throw Error('INVALID_RETEST_ROW');
 const key=JSON.stringify([r.caseId,r.browser]);
 if(map.has(key))throw Error('DUPLICATE_RETEST_CASE');
 map.set(key,{caseId:r.caseId,browser:r.browser,status:r.status});
 }
 return [...map.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([,r])=>r);
}
export function compareRevisions(previous,current){
 const a=new Map(normalize(previous).map(r=>[JSON.stringify([r.caseId,r.browser]),r]));
 const b=new Map(normalize(current).map(r=>[JSON.stringify([r.caseId,r.browser]),r]));
 return [...new Set([...a.keys(),...b.keys()])].sort().map(key=>{
 const old=a.get(key),next=b.get(key),before=old?.status||'untested',after=next?.status||'untested';
 const state=after==='passed'?(before==='failed'?'fixed':'passed'):after==='failed'?(before==='failed'?'recurring':before==='passed'?'new':'unconfirmed-new'):'untested';
 return {caseId:(next||old).caseId,browser:(next||old).browser,before,after,state};
 });
}
export function saveRevision(root,scope,revision,rows){
 if(!slug(revision))throw Error('INVALID_REVISION');
 const dir=directory(root,scope),data={version:1,scopeKey:path.basename(dir),revision,rows:normalize(rows)};
 fs.mkdirSync(dir,{recursive:true,mode:0o700});
 const file=privatePath.assertPrivatePath(path.join(dir,revision+'.json'));
 const body=JSON.stringify(data);
 try{fs.writeFileSync(file,body,{flag:'wx',mode:0o600});}catch(e){if(e.code!=='EEXIST'||fs.readFileSync(file,'utf8')!==body)throw e;}
 return hash(body);
}
export function loadRevision(root,scope,revision){
 if(!slug(revision))throw Error('INVALID_REVISION');
 const dir=directory(root,scope),file=privatePath.assertPrivatePath(path.join(dir,revision+'.json'));
 if(fs.statSync(file).size>5000000)throw Error('REVISION_TOO_LARGE');
 const data=JSON.parse(fs.readFileSync(file,'utf8'));
 if(data.version!==1||data.scopeKey!==path.basename(dir)||data.revision!==revision)throw Error('REVISION_SCOPE_MISMATCH');
 return normalize(data.rows);
}
