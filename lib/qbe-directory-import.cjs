'use strict';
const {normalizeDomain}=require('./qbe-domain-intelligence.cjs');
function importDirectory(rows,policy){
 if(!policy||policy.licenseReviewed!==true||policy.optInVerified!==true||typeof policy.sourceId!=='string'||!policy.sourceId.trim())throw Error('QBE_DIRECTORY_REVIEW_REQUIRED');
 if(!Array.isArray(rows)||rows.length>1000)throw Error('QBE_DIRECTORY_LIMIT');
 return [...new Set(rows.map(r=>normalizeDomain(r.url)))].sort().map(domain=>({domain,sourceId:policy.sourceId,mode:'directory-only',liveAuthorized:false,contactAuthorized:false}));
}
module.exports={importDirectory};
