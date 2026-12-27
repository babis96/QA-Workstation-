'use strict';
function importIndex(lines,{indexId,termsReviewed=false,sourceUrl}={}){
 if(termsReviewed!==true||typeof indexId!=='string'||!/^CC-MAIN-\d{4}-\d{2}$/.test(indexId)||sourceUrl!=='https://index.commoncrawl.org/'+indexId+'-index')throw Error('QBE_SOURCE_REVIEW_REQUIRED');
 if(typeof lines!=='string'||Buffer.byteLength(lines)>1048576)throw Error('QBE_IMPORT_LIMIT');
 const observations=[];
 for(const line of lines.split(/\r?\n/).filter(Boolean)){
  const row=JSON.parse(line);
  const url=new URL(row.url);
  if(!['http:','https:'].includes(url.protocol)||url.username||url.password||!/^\d{14}$/.test(row.timestamp)||String(row.status)!=='200'||typeof row.digest!=='string'||!row.digest)throw Error('QBE_INVALID_INDEX_ROW');
  observations.push({domain:url.hostname,sourceUrl,indexId,snapshot:row.timestamp,digest:row.digest,mode:'archive-only',country:null,liveAuthorized:false});
 }
 return observations;
}
module.exports={importIndex};
