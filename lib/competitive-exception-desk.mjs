import {createHash} from 'node:crypto';
const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
export function exceptionDesk(draft,scope){
 if(!draft||draft.scope?.tenantId!==scope?.tenantId||draft.scope?.orderId!==scope?.orderId||draft.executionAuthorized!==false||!draft.id)throw Error('INVALID_DRAFT_SCOPE');
 const revision=digest(draft), items=new Map();
 function add(kind,subject){
 const id=digest([scope.tenantId,scope.orderId,draft.id,kind,subject]);
 items.set(id,{id,kind,subject,blocking:true,status:'pending',requiresHuman:true});
 }
 for(const kind of draft.exceptions) add(kind,'onboarding');
 for(const item of draft.plan??[]){
 if(item.status==='missing-oracle')add('missing-oracle',item.testId);
 if(item.status==='ambiguous-selector'||item.missingPrerequisites?.includes('selector'))add('ambiguous-selector',item.testId);
 }
 return {scope:{...scope},draftId:draft.id,revision,items:[...items.values()].sort((a,b)=>a.id.localeCompare(b.id)),executionAuthorized:false};
}
export function recordExceptionDecision(desk,scope,input){
 if(desk.scope.tenantId!==scope.tenantId||desk.scope.orderId!==scope.orderId)throw Error('FOREIGN_SCOPE');
 if(!input||Object.keys(input).some(k=>!['exceptionId','revision','decision','note','operator'].includes(k))||input.revision!==desk.revision||!desk.items.some(x=>x.id===input.exceptionId)||!['needs-information','reviewed'].includes(input.decision)||typeof input.note!=='string'||!input.note.trim()||input.note.length>2000||typeof input.operator!=='string'||!/^[a-zA-Z0-9_-]{1,64}$/.test(input.operator))throw Error('INVALID_DECISION');
 return {scope:{...scope},draftId:desk.draftId,revision:desk.revision,exceptionId:input.exceptionId,decision:input.decision,note:input.note.trim(),operator:input.operator,operatorIdentityVerified:false,recordedAt:new Date().toISOString(),blocking:true,executionAuthorized:false};
}
