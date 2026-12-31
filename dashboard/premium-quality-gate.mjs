// Independent DOM checks, before printing. No dependency on renderer internals.
const ids=['cover','summary','score','release','impact','findings','detail','compatibility','journey','financial','coverage','remediation','retest','limitations','appendix','conclusion','delivery'];
export async function verifyPremiumPage(page,lang,synthetic){
 const result=await page.evaluate(()=>{
  const sections=[...document.querySelectorAll('.premium-page')];
  return {lang:document.documentElement.lang,version:document.body.dataset.premiumVersion,mastheads:document.querySelectorAll('.report-masthead').length,
  overview:document.querySelectorAll('.cover-overview').length,sections:document.querySelectorAll('#cover .section-label').length,ids:sections.map(s=>s.id),headings:sections.map(s=>s.querySelector('h1')?.textContent?.trim()),overflow:sections.flatMap((s,i)=>s.scrollWidth>s.clientWidth+1?[i+1]:[]),text:document.body.innerText,images:[...document.images].every(i=>i.complete&&i.naturalWidth>0),external:document.querySelectorAll('script,iframe,object,embed,link[rel=stylesheet]').length,kpis:document.querySelectorAll('.kpi-strip .kpi-value').length,rings:document.querySelectorAll('.gauge .ring').length,groupCount:document.querySelectorAll('.page-group').length,invalidImages:[...document.images].some(i=>!/^data:image\/(png|jpeg);base64,/.test(i.getAttribute('src')||''))};
 });
 if(result.lang!==lang||result.version!=='5'||JSON.stringify(result.ids)!==JSON.stringify(ids)||result.headings.some(x=>!x)||new Set(result.headings).size!==ids.length)throw Error('Premium V5 section contract failed');
 if(result.mastheads!==1||result.overview!==1||result.sections!==3||result.overflow.length||!result.images||result.external||result.invalidImages||result.kpis!==8||result.rings!==2||result.groupCount!==8)throw Error('Premium V5 layout or resource contract failed: '+JSON.stringify({overflow:result.overflow,images:result.images,external:result.external}));
 if(/expect\(locator\)|Call log:/.test(result.text))throw Error('Raw runner logs in client report');
 if(synthetic&&!result.text.includes('SYNTHETIC DEMO'))throw Error('Missing synthetic label');
 // User-supplied titles, evidence and customer names must remain verbatim in either language.
 const expected=lang==='en'?'Executive summary':'Εκτελεστική σύνοψη';
 if(result.headings[1]!==expected)throw Error('Incorrect localized UI label');
 return result;
}
