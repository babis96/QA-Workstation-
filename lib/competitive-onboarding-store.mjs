import fs from 'node:fs';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import {draftOnboarding} from './competitive-onboarding.mjs';
function dir(root,scope){
 if(!path.isAbsolute(root)||!['tenantId','orderId'].every(k=>typeof scope?.[k]==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(scope[k])))throw Error('INVALID_SCOPE');
 return privatePath.assertPrivatePath(path.join(root,'onboarding',createHash('sha256').update(JSON.stringify([scope.tenantId,scope.orderId])).digest('hex')));
}
export function saveOnboarding(root,scope,input,observations){
 const draft=draftOnboarding(input,scope,observations),folder=dir(root,scope),id=randomUUID();
 fs.mkdirSync(folder,{recursive:true,mode:0o700});
 fs.writeFileSync(privatePath.assertPrivatePath(path.join(folder,id+'.json')),JSON.stringify({id,input:typeof input==='string'?JSON.parse(input):input,observations}),{flag:'wx',mode:0o600});
 return {id,...draft};
}
export function loadOnboarding(root,scope){
 const folder=dir(root,scope);if(!fs.existsSync(folder))return [];
 return fs.readdirSync(folder).filter(n=>/^[a-f0-9-]{36}\.json$/.test(n)).sort().map(n=>{
 const file=privatePath.assertPrivatePath(path.join(folder,n));if(fs.statSync(file).size>2000000)throw Error('INVALID_RECORD');
 const row=JSON.parse(fs.readFileSync(file,'utf8'));if(row.id+'.json'!==n)throw Error('INVALID_RECORD');
 return {id:row.id,...draftOnboarding(row.input,scope,row.observations)};
 });
}

import {reviewOnboarding} from './competitive-onboarding-review.mjs';
export function saveOnboardingReview(root,scope,id,input){
 const draft=loadOnboarding(root,scope).find(d=>d.id===id);
 if(!draft)throw Error('DRAFT_NOT_FOUND');
 const review={id:randomUUID(),...reviewOnboarding(draft,scope,input)};
 const folder=privatePath.assertPrivatePath(path.join(dir(root,scope),'reviews'));
 fs.mkdirSync(folder,{recursive:true,mode:0o700});
 fs.writeFileSync(privatePath.assertPrivatePath(path.join(folder,review.id+'.json')),JSON.stringify(review),{flag:'wx',mode:0o600});
 return review;
}
export function loadOnboardingReviews(root,scope){
 const folder=privatePath.assertPrivatePath(path.join(dir(root,scope),'reviews'));
 if(!fs.existsSync(folder))return [];
 return fs.readdirSync(folder).filter(n=>/^[a-f0-9-]{36}\.json$/.test(n)).map(n=>{
 const file=privatePath.assertPrivatePath(path.join(folder,n));if(fs.statSync(file).size>65536)throw Error('INVALID_REVIEW');
 const r=JSON.parse(fs.readFileSync(file,'utf8'));
 if(r.id+'.json'!==n||r.scope?.tenantId!==scope.tenantId||r.scope?.orderId!==scope.orderId||r.executionAuthorized!==false)throw Error('INVALID_REVIEW');
 return r;
 });
}

import {exceptionDesk,recordExceptionDecision} from './competitive-exception-desk.mjs';
export function loadExceptionDesk(root,scope,draftId){
 const draft=loadOnboarding(root,scope).find(d=>d.id===draftId);
 if(!draft)throw Error('DRAFT_NOT_FOUND');
 const desk=exceptionDesk(draft,scope);
 const folder=privatePath.assertPrivatePath(path.join(dir(root,scope),'exceptions'));
 const decisions=fs.existsSync(folder)?fs.readdirSync(folder).filter(n=>/^[a-f0-9-]{36}\.json$/.test(n)).map(n=>{
 const file=privatePath.assertPrivatePath(path.join(folder,n));
 if(fs.statSync(file).size>65536)throw Error('INVALID_RECORD');
 const row=JSON.parse(fs.readFileSync(file,'utf8'));
 if(row.id+'.json'!==n||row.scope?.tenantId!==scope.tenantId||row.scope?.orderId!==scope.orderId||row.executionAuthorized!==false||row.blocking!==true)throw Error('INVALID_RECORD');
 return row;
 }).filter(r=>r.draftId===draftId&&r.revision===desk.revision):[];
 return {...desk,decisions};
}
export function saveExceptionDecision(root,scope,draftId,input){
 const desk=loadExceptionDesk(root,scope,draftId);
 const row={id:randomUUID(),...recordExceptionDecision(desk,scope,input)};
 const folder=privatePath.assertPrivatePath(path.join(dir(root,scope),'exceptions'));
 fs.mkdirSync(folder,{recursive:true,mode:0o700});
 fs.writeFileSync(privatePath.assertPrivatePath(path.join(folder,row.id+'.json')),JSON.stringify(row),{flag:'wx',mode:0o600});
 return row;
}
