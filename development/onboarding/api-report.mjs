export function apiReport(report,site){
 if(typeof site!=='string'||!site.trim()||!Array.isArray(report.results)) throw new TypeError('invalid report');
 const specs=[...report.results].sort((a,b)=>String(a.projectName||'api-sandbox').localeCompare(String(b.projectName||'api-sandbox'))||String(a.path).localeCompare(String(b.path))).map(row=>{
 const passed=row.pass===true;
 const title=row.method==='COMPARE'?'Financial comparison '+row.path:'API '+row.method+' '+row.path;
 const message=[row.method==='COMPARE'?'Financial discrepancy':'HTTP '+(row.status??'error'),...(row.findings||[]).map(f=>f.code+' at '+f.path)].join('; ');
 return {title,tests:[{projectName:row.projectName||'api-sandbox',status:passed?'expected':'unexpected',results:[{status:passed?'passed':'failed',...(passed?{}:{error:{message}})}]}]};
 });
 return {stats:{startTime:new Date().toISOString(),expected:specs.filter(s=>s.tests[0].status==='expected').length,unexpected:specs.filter(s=>s.tests[0].status==='unexpected').length},suites:[{title:site,specs}]};
}

export function correlationReport(rows,site){
 return apiReport({results:rows.map(r=>({method:'COMPARE',projectName:/^(chromium|firefox|webkit)\//.exec(r.id)?.[1]||'financial-sandbox',path:r.id,status:null,pass:r.pass,findings:r.pass?[]:[{code:r.reason,path:'UI '+(r.ui?.cents??'missing')+' '+(r.ui?.currency??'')+' / API '+(r.api?.cents??'missing')+' '+(r.api?.currency??'')+' (minor units)'}]}))},site);
}
