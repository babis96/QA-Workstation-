// Closed field lists for client report summaries. Values also pass the
// separate privacy scanner before they are stored or published.
const fail=()=>{throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED UNKNOWN_FIELD');};
const fields={
 summary:['slug','client','baseUrl','runId','timestamp','rows','checks','blockers','conditions','referenceHash',
  'visualComparison','context','hasApprovedPlan','plannedTotal','requiredIds','decision'],
 row:['id','status','level','severity','http','ms','details','path','scopeHash','method','expected','owner',
  'effort','due','title','steps','impact','close','money','browser','device'],
 money:['expectedCents','uiCents','apiCents','orderCents','currency'],
 context:['build','scope','limits','environment','scopeRevision','retests'],
 scope:['domains','urls','skus','journeys','languages','currencies','environments','retests',
  'paths','pages','features','description','included','excluded','tenantId','orderId','runId'],
 retest:['id','state','original','originalContext','failureBuilds','historyOverflow','previousBuild','evidence'],
 original:['id','status','path','expected','method','browser','device','scopeHash'],
 originalContext:['build','environment','scopeRevision'],
 visual:['baseline','candidate','comparison'],
 capture:['version','width','height','browser','slug','baseUrl','maskPolicy','capturedAt','hash'],
 comparison:['status','canCompare','diffPct','thresholdPct','captureType','mobileNote']
};
const children={summary:{rows:['row'],checks:['row'],context:'context',visualComparison:'visual'},
 row:{money:'money'},context:{scope:'scope',limits:'scope',retests:['retest']},
 retest:{original:'original',originalContext:'originalContext'},
 visual:{baseline:'capture',candidate:'capture',comparison:'comparison'}};
function scalar(value){return value==null||['string','boolean'].includes(typeof value)||
 (typeof value==='number'&&Number.isFinite(value));}
function check(value,type,depth=0){
 if(depth>12)fail();
 if(value==null&&depth>0)return;
 if(type==='scope'&&(scalar(value)||(Array.isArray(value)&&value.length<=10000&&value.every(scalar))))return;
 if(!value||typeof value!=='object'||Array.isArray(value)||
  ![Object.prototype,null].includes(Object.getPrototypeOf(value)))fail();
 for(const [key,item] of Object.entries(value)){
  if(!fields[type].includes(key))fail();
  const child=children[type]?.[key];
  if(Array.isArray(child)){
   if(!Array.isArray(item)||item.length>10000)fail();
   for(const entry of item)check(entry,child[0],depth+1);
  }else if(child){check(item,child,depth+1);}
  else if(!scalar(item)&&!(Array.isArray(item)&&item.length<=10000&&item.every(scalar)))fail();
 }
}
export function assertClientSummaryFields(summary){
 if(summary?.rows!=null&&summary?.checks!=null)fail();
 check(summary,'summary');return true;
}
