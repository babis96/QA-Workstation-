// Deterministic offline classification; hypotheses, never confirmed root causes.
export function classifyFailure(f){
 const err=String(f.err??'');
 const rules=[
 ['environment','medium',/ERR_NAME_NOT_RESOLVED|ECONNREFUSED|browserType.launch|executable doesn't exist/i,'ENVIRONMENT_SIGNAL'],
 ['test_issue','medium',/strict mode violation|invalid selector|SyntaxError/i,'TEST_SIGNAL'],
 ['real_bug','high',/PAYMENT-ORDER-COUNT|PAYMENT-ORDER-AMOUNT|FINANCIAL.*MISMATCH/i,'FINANCIAL_ASSERTION'],
 ['real_bug','medium',/API-(?:VALUE|TYPE|STATUS|HEADER|CONTENT-TYPE|JSON-PARSE)|CRM-RECEIPT-MISSING/i,'CONTRACT_ASSERTION']];
 if(f.status==='flaky')return {category:'flaky',severity:'medium',reason:'RETRY_RECOVERED',confirmed:false};
 for(const [category,severity,pattern,reason] of rules)if(pattern.test(err))return {category,severity,reason,confirmed:false};
 return {category:'unknown',severity:'unassessed',reason:'INSUFFICIENT_EVIDENCE',confirmed:false};
}
