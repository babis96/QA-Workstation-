// Independent DOM checks, before printing. No dependency on renderer internals.
export async function verifyPremiumPage(page,lang,synthetic){
 const result=await page.evaluate(()=>{
  const sections=[...document.querySelectorAll('.premium-page')];
  return {lang:document.documentElement.lang,count:sections.length,headings:sections.map(s=>s.querySelector('h1')?.textContent?.trim()),overflow:sections.flatMap((s,i)=>s.scrollWidth>s.clientWidth+1?[i+1]:[]),text:document.body.innerText,images:[...document.images].every(i=>i.complete&&i.naturalWidth>0),external:[...document.querySelectorAll('script,iframe,object,embed,link[rel=stylesheet]')].length};
 });
 if(result.lang!==lang||result.count!==17||result.headings.some(x=>!x)||new Set(result.headings).size!==17)throw Error('Premium section contract failed');
 if(result.overflow.length||!result.images||result.external)throw Error('Premium layout or resource contract failed');
 if(/expect\(locator\)|Call log:/.test(result.text))throw Error('Raw runner logs in client report');
 if(synthetic&&!result.text.includes('SYNTHETIC DEMO'))throw Error('Missing synthetic label');
 if(lang==='en'){const lines=result.text.split('\n').filter(l=>/\p{Script=Greek}/u.test(l));if(lines.length)throw Error('Greek script in English report: '+JSON.stringify(lines));}
 return result;
}
