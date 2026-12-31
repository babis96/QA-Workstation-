// Independent DOM and resource checks for the locked Canva V4 design.
const ids=['cover','summary','score','release','impact','findings','detail','compatibility','journey','financial','coverage','remediation','retest','limitations','appendix','conclusion','delivery'];
export async function verifyPremiumPage(page,lang,synthetic){
 const result=await page.evaluate(()=>{
  const sections=[...document.querySelectorAll('.premium-page')];
  const gauge=document.querySelector('#cover .gauge svg');
  const hero=document.querySelector('#cover .hero');
  return {lang:document.documentElement.lang,version:document.body.dataset.premiumVersion,lock:document.body.dataset.designLock,
   ids:sections.map(s=>s.id),headings:sections.map(s=>s.querySelector('h1')?.textContent?.trim()),
   overflow:sections.flatMap((s,i)=>{
    const checked=s.id==='cover'?s.querySelector('.cover-content'):s;
    return checked&&checked.scrollWidth>checked.clientWidth+1?[i+1]:[];
   }),
   text:document.body.innerText,images:[...document.images].every(i=>i.complete&&i.naturalWidth>0),
   external:document.querySelectorAll('script,iframe,object,embed,link[rel=stylesheet]').length,
   kpis:document.querySelectorAll('#cover .kpi-value').length,
   ticks:gauge?.querySelectorAll('line').length||0,groups:document.querySelectorAll('.page-group').length,
   numbers:document.querySelectorAll('.section-number').length,
   navy:hero?getComputedStyle(hero).backgroundColor:null,
   font:document.fonts.check('700 16px "Noto Sans"'),
   invalidImages:[...document.images].some(i=>!/^data:image\/(png|jpeg);base64,/.test(i.getAttribute('src')||''))};
 });
 if(result.lang!==lang||result.version!=='4'||result.lock!=='canva-v4'||JSON.stringify(result.ids)!==JSON.stringify(ids)||
  result.headings.some(x=>!x)||new Set(result.headings).size!==ids.length)throw Error('Canva V4 section contract failed');
 if(result.overflow.length||!result.images||result.external||result.invalidImages||result.kpis!==8||result.ticks!==140||
  result.groups!==8||result.numbers!==16||result.navy!=='rgb(11, 31, 58)'||!result.font)
  throw Error('Canva V4 visual contract failed: '+JSON.stringify({overflow:result.overflow,images:result.images,external:result.external,navy:result.navy,font:result.font}));
 if(/expect\(locator\)|Call log:/.test(result.text))throw Error('Raw runner logs in client report');
 if(synthetic&&!result.text.includes('SYNTHETIC DEMO'))throw Error('Missing synthetic label');
 if(result.headings[1] !== (lang==='en'?'Executive summary':'Εκτελεστική σύνοψη'))throw Error('Incorrect localized UI label');
 return result;
}
