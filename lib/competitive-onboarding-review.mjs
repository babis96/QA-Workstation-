import {createHash} from 'node:crypto';
export function reviewOnboarding(draft,scope,input){
 if(!draft||draft.scope?.tenantId!==scope?.tenantId||draft.scope?.orderId!==scope?.orderId)throw Error('FOREIGN_SCOPE');
 if(!input||!['reviewed','needs-information'].includes(input.decision)||typeof input.note!=='string'||!input.note.trim()||input.note.length>2000||Object.keys(input).some(k=>!['decision','note'].includes(k)))throw Error('INVALID_REVIEW');
 if(draft.executionAuthorized!==false)throw Error('INVALID_DRAFT');
 return {draftId:draft.id,scope:{tenantId:scope.tenantId,orderId:scope.orderId},draftDigest:createHash('sha256').update(JSON.stringify(draft)).digest('hex'),decision:input.decision,note:input.note.trim(),remainingExceptions:[...draft.exceptions],executionAuthorized:false};
}
