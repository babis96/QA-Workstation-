// Keep monetary observations in integer minor units until their currency is known.
const currencies=new Set(Intl.supportedValuesOf('currency'));
export function resolveMonetaryContext(context={}){
 const currency=typeof context?.currency==='string'&&currencies.has(context.currency)?context.currency:null;
 let precision=context?.precision;
 if(precision==null&&currency){
  precision=new Intl.NumberFormat('en',{style:'currency',currency}).resolvedOptions().maximumFractionDigits;
 }
 return currency&&Number.isSafeInteger(precision)&&precision>=0&&precision<=6?{currency,precision}:null;
}
export function formatMinor(value,context={},lang='en'){
 if(!Number.isSafeInteger(value))return null;
 const resolved=resolveMonetaryContext(context);
 if(!resolved)
  return String(value)+(lang==='el'?' μονάδες υποδιαίρεσης':' minor units');
 const {currency,precision}=resolved;
 const n=BigInt(value),abs=n<0n?-n:n,digits=abs.toString().padStart(precision+1,'0');
 const whole=precision?digits.slice(0,-precision):digits;
 const fraction=precision?(lang==='el'?',':'.')+digits.slice(-precision):'';
 return currency+' '+(n<0n?'-':'')+whole+fraction;
}
