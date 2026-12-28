'use strict';
const {deduplicateDomains}=require('./qbe-domain-intelligence.cjs');
function importHttpArchive(rows,policy){
 if(!policy||policy.termsReviewed!==true||policy.freeVerified!==true||policy.costCents!==0||!/^\d{4}-\d{2}-\d{2}$/.test(policy.snapshot||''))throw Error('QBE_ARCHIVE_POLICY_REQUIRED');
 if(!Array.isArray(rows)||rows.length>1000)throw Error('QBE_ARCHIVE_LIMIT');
 return deduplicateDomains(rows.map(r=>r.url)).map(domain=>({domain,source:'HTTP Archive',snapshot:policy.snapshot,mode:'archive-only',liveAuthorized:false}));
}
module.exports={importHttpArchive};
