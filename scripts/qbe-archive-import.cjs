'use strict';
const {openStore}=require('../lib/qbe-store.cjs');
async function main(){
 const [file,indexId]=process.argv.slice(2);
 if(process.env.QBE_ARCHIVE_TERMS_REVIEWED!=='yes'||!/^CC-MAIN-\d{4}-\d{2}$/.test(indexId||''))throw Error('QBE_SOURCE_REVIEW_REQUIRED');
 const sourceUrl='https://index.commoncrawl.org/'+indexId+'-index';
 const url=new URL(sourceUrl);url.search=new URLSearchParams({url:'example.org',output:'json',limit:'5',filter:'status:200'}).toString();
 const store=openStore(file);
 try{
  const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(20000)});
  if(!res.ok)throw Error('QBE_ARCHIVE_HTTP_'+res.status);
  const reader=res.body.getReader();let size=0;const chunks=[];
  for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1048576){await reader.cancel();throw Error('QBE_IMPORT_LIMIT');}chunks.push(value);}
  const result=store.importArchive(Buffer.concat(chunks).toString('utf8'),{indexId,sourceUrl,termsReviewed:true});
  console.log(JSON.stringify({...result,persisted:store.archiveCount()}));
 }finally{store.close();}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
