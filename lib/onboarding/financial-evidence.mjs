// Integer minor units; never treat missing or malformed evidence as a pass.
export function compareFinancialEvidence({ui,api,expected}){
 const findings=[];
 for(const field of ['shipping','total','vat']){
  if(!Number.isSafeInteger(expected?.[field])||expected[field]<0)throw Error('invalid_expected_financial_evidence');
  for(const [source,observed] of Object.entries({ui,api})){
   const actual=observed?.[field];
   if(!Number.isSafeInteger(actual)||actual<0) findings.push({field,source,expectedCents:expected[field],actualCents:null,deltaCents:null,reason:'invalid_evidence'});
   else if(actual!==expected[field])findings.push({field,source,expectedCents:expected[field],actualCents:actual,deltaCents:actual-expected[field],reason:'amount_mismatch'});
  }
 }
 return findings;
}
