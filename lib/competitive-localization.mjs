export async function auditLocalization(page,oracle){
 if(!oracle||typeof oracle.locale!=='string'||!['ltr','rtl'].includes(oracle.direction)||!Array.isArray(oracle.prices)||oracle.prices.length>20||!Array.isArray(oracle.textSelectors)||oracle.textSelectors.length>30)throw Error('INVALID_LOCALIZATION_ORACLE');
 const locale=Intl.getCanonicalLocales(oracle.locale)[0];
 const valid=s=>typeof s==='string'&&/^#[a-zA-Z][\w-]{0,63}$/.test(s);
 if(oracle.textSelectors.some(s=>!valid(s)))throw Error('INVALID_LOCALIZATION_SELECTOR');
 const expectedPrices=oracle.prices.map(p=>{
 if(!valid(p.selector)||!Number.isSafeInteger(p.minor)||p.minor<0||!/^[A-Z]{3}$/.test(p.currency))throw Error('INVALID_LOCALIZATION_PRICE');
 const format=new Intl.NumberFormat(locale,{style:'currency',currency:p.currency});
 const precision=format.resolvedOptions().maximumFractionDigits;
 return {selector:p.selector,expected:format.format(p.minor/10**precision)};
 });
 const actual=await page.evaluate(({prices,selectors})=>{
 const inspect=s=>{const nodes=document.querySelectorAll(s);if(nodes.length!==1)return null;const e=nodes[0];return {text:e.textContent.trim(),overflow:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1};};
 return {locale:document.documentElement.lang,direction:getComputedStyle(document.documentElement).direction,prices:prices.map(p=>inspect(p.selector)),texts:selectors.map(inspect),pageOverflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1};
 },{prices:expectedPrices,selectors:oracle.textSelectors});
 const findings=[];const normalize=s=>s.replace(/\s/gu,' ').trim();
 let actualLocale;try{actualLocale=Intl.getCanonicalLocales(actual.locale)[0]}catch{}
 if(actualLocale!==locale)findings.push({kind:'locale-mismatch'});
 if(actual.direction!==oracle.direction)findings.push({kind:'direction-mismatch'});
 expectedPrices.forEach((p,i)=>{const a=actual.prices[i];if(!a)findings.push({kind:'missing-price',selector:p.selector});else if(normalize(a.text)!==normalize(p.expected))findings.push({kind:'currency-format-mismatch',selector:p.selector});});
 oracle.textSelectors.forEach((selector,i)=>{const a=actual.texts[i];if(!a)findings.push({kind:'missing-text',selector});else if(a.overflow)findings.push({kind:'text-overflow',selector});});
 if(actual.pageOverflow)findings.push({kind:'page-overflow'});
 return {locale,direction:oracle.direction,findings,translationQuality:'manual-review-required'};
}
