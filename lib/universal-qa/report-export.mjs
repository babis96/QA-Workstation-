import { digest,freeze } from './contracts.mjs';
import { redact } from './evidence.mjs';

const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const display=x=>typeof x==='string'?x:JSON.stringify(x);
function checkReport(r){
  if(!r||r.schema!==1||!Array.isArray(r.results)||!r.summary||typeof r.run!=='string'||
    !['fixture','staging'].includes(r.environment))throw Error('UQA_EXPORT_REPORT');
}
const labels={
  el:{title:'Έκθεση ελέγχου QA',fixture:'Συνθετικό περιβάλλον. Δεν ελέγχθηκε σύστημα πελάτη.',staging:'Εγκεκριμένο staging. Μόνο αναγνώσεις.',
    run:'Εκτέλεση',build:'Έκδοση',scope:'Προφίλ',summary:'Σύνοψη',details:'Αποτελέσματα',
    case:'Περίπτωση',verdict:'Έκβαση',expected:'Αναμενόμενο',actual:'Παρατήρηση',limits:'Περιορισμοί',
    coverage:'Αποφασισμένοι έλεγχοι',evidence:'Τεκμήρια'},
  en:{title:'QA test report',fixture:'Synthetic environment. No customer system was tested.',staging:'Authorized staging. Read-only checks.',
    run:'Run',build:'Build',scope:'Profile',summary:'Summary',details:'Results',
    case:'Case',verdict:'Verdict',expected:'Expected',actual:'Observed',limits:'Limitations',
    coverage:'Decided checks',evidence:'Evidence'}
};
export function reportHtml(report,{language='el'}={}){
  checkReport(report);if(!Object.hasOwn(labels,language))throw Error('UQA_EXPORT_LANGUAGE');const l=labels[language];
  const h=escape,counts=Object.entries(report.summary.counts).map(([v,n])=>
    '<span class="pill '+h(v)+'">'+h(v)+' '+h(n)+'</span>').join('');
  const coverage=report.summary.decidedCoverage===null?'—':(100*report.summary.decidedCoverage).toFixed(1)+'%';
  const rows=report.results.map(r=>`<tr><td>${h(r.caseId)} · ${h(r.step+1)}<br><small>${h(r.capability)} ${h(r.path)}</small></td>
<td class="${h(r.verdict)}">${h(r.verdict)}</td><td>${h(display(r.expected))}</td>
<td>${h(display(r.actual))}<br><small>${h(r.reason)}</small></td><td><small>${h((r.evidence||[]).join(', '))}</small></td></tr>`).join('');
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><title>${h(l.title)}</title>
<style>@page{size:A4;margin:16mm}*{box-sizing:border-box}body{font:12px/1.5 system-ui,sans-serif;color:#172941;margin:0}
header{background:#102541;color:white;padding:22px;border-radius:8px}h1{font-size:25px;margin:6px 0}h2{font-size:17px;margin:20px 0 8px}
small{color:#596b80;overflow-wrap:anywhere}header small{color:#a7e0d3}.notice{padding:10px;background:#fff2da;border-left:4px solid #b8730a}
.pill{display:inline-block;margin:3px;padding:4px 8px;border:1px solid #c8d3df;border-radius:12px}
table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{text-align:left;vertical-align:top;padding:7px;border-bottom:1px solid #d5dce7;overflow-wrap:anywhere}
th{background:#e8eef5}tr{break-inside:avoid}.PASS{color:#08745a}.FAIL,.ERROR{color:#a82224}.BLOCKED,.INCONCLUSIVE{color:#87540a}
.meta{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}li{overflow-wrap:anywhere}
</style></head><body><header><small>QA WORKSTATION / 2.0</small><h1>${h(l.title)}</h1>${h(report.run)}</header>
<div class="meta"><div><b>${h(l.run)}</b><br>${h(report.run)}</div><div><b>${h(l.build)}</b><br>${h(report.build)}</div>
<div><b>${h(l.scope)}</b><br>${h(report.profile)}</div></div><p class="notice">${h(l[report.environment])}</p>
<h2>${h(l.summary)}</h2><div>${counts}</div><p>${h(l.coverage)} · ${h(coverage)}</p>
<h2>${h(l.details)}</h2><table><thead><tr><th>${h(l.case)}</th><th>${h(l.verdict)}</th>
<th>${h(l.expected)}</th><th>${h(l.actual)}</th><th>${h(l.evidence)}</th></tr></thead><tbody>${rows}</tbody></table>
<h2>${h(l.limits)}</h2><ul>${report.limitations.map(x=>'<li>'+h(x)+'</li>').join('')}</ul>
<small>Plan SHA-256 · ${h(report.planDigest)}</small></body></html>`;
}
function csvCell(value){
  let s=String(value??'');if(/^[\s]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
  return '"'+s.replace(/"/g,'""')+'"';
}
export function reportCsv(report){
  checkReport(report);
  const rows=[['run','build','case','step','capability','path','verdict','expected','observed','reason','evidence'],
    ...report.results.map(r=>[report.run,report.build,r.caseId,r.step+1,r.capability,r.path,r.verdict,
      display(r.expected),display(r.actual),r.reason,(r.evidence||[]).join(' ')])];
  return rows.map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n';
}
export async function reportPdf(report,options={}){
  const html=reportHtml(report,options),pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
  const browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox'],timeout:15000});
  try{
    const context=await browser.newContext({javaScriptEnabled:false,serviceWorkers:'block'});
    try{
      await context.route('**/*',route=>route.abort('blockedbyclient'));
      const page=await context.newPage();await page.setContent(html,{waitUntil:'load',timeout:10000});
      let timer;
      try{return await Promise.race([page.pdf({format:'A4',printBackground:true}),
        new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('UQA_EXPORT_TIMEOUT')),20000);})]);}
      finally{clearTimeout(timer);}
    }finally{await context.close();}
  }finally{await browser.close();}
}

// Only aligned assertions from different retained, reviewed runs are comparable.
export function compareReports(before,after){
  checkReport(before);checkReport(after);
  if(before.tenant!==after.tenant||before.project!==after.project||before.profile!==after.profile||
    before.environment!==after.environment||before.targetDigest!==after.targetDigest||before.run===after.run||before.cleanup!=='clean'||after.cleanup!=='clean')
    throw Error('UQA_RETEST_SCOPE');
  const index=r=>{
    const m=new Map();for(const x of r.results){
      const k=x.caseId+'/'+x.step;if(m.has(k)||!/^([a-f0-9]{64})$/.test(x.expectationDigest||''))throw Error('UQA_RETEST_BINDING');
      m.set(k,x);
    }return m;
  };
  const a=index(before),b=index(after),rows=[];
  for(const key of new Set([...a.keys(),...b.keys()])){
    const x=a.get(key),y=b.get(key);let outcome;
    if(!x)outcome='new';
    else if(!y)outcome='not_retested';
    else if(x.expectationDigest!==y.expectationDigest)outcome='incomparable';
    else if(!['PASS','FAIL'].includes(x.verdict)||!['PASS','FAIL'].includes(y.verdict))outcome='blocked';
    else if(x.verdict==='FAIL'&&y.verdict==='PASS')outcome='fixed';
    else if(x.verdict==='PASS'&&y.verdict==='FAIL')outcome='regression';
    else if(x.verdict==='FAIL')outcome='remaining';
    else outcome='stable';
    rows.push({caseId:(x||y).caseId,step:(x||y).step,before:x?.verdict??null,after:y?.verdict??null,outcome});
  }
  const counts={};for(const r of rows)counts[r.outcome]=(counts[r.outcome]||0)+1;
  return freeze({before:{run:before.run,build:before.build,digest:digest(before)},
    after:{run:after.run,build:after.build,digest:digest(after)},counts,rows});
}
