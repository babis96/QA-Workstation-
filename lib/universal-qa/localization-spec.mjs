const locales=['el-GR','en-GB','it-IT','ar-SA'];
const exact=(v,k)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k;
const text=(v,n)=>typeof v==='string'&&v.length<=n;
export function validateLocalization(s){
  if(!exact(s,'amount,count,currency,instant,locales,text,timezone,version')||s.version!==1||
    !Number.isFinite(s.amount)||Math.abs(s.amount)>1e12||!['EUR','GBP','USD','SAR'].includes(s.currency)||
    !Number.isSafeInteger(s.count)||s.count<0||s.count>1000000||
    typeof s.instant!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(s.instant)||
    !Number.isFinite(Date.parse(s.instant))||new Date(s.instant).toISOString().replace('.000Z','Z')!==s.instant||
    !['Europe/Rome','Europe/Athens','Europe/London','Asia/Riyadh','UTC'].includes(s.timezone)||
    !text(s.text,200)||!Array.isArray(s.locales)||!s.locales.length||s.locales.length>4||
    new Set(s.locales.map(x=>x.locale)).size!==s.locales.length)throw Error('UQA_LOCALE_SCENARIO');
  for(const entry of s.locales){
    if(!exact(entry,'locale,observed')||!locales.includes(entry.locale)||
      !exact(entry.observed,'date,dir,lang,money,plural,storedText,time')||
      Object.values(entry.observed).some(v=>!text(v,300)))throw Error('UQA_LOCALE_SCENARIO');
  }
  return true;
}
