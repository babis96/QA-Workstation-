// Offline financial oracle. All monetary values are integer minor units.
const money=(n)=>{if(!Number.isSafeInteger(n)||n<0)throw Error('INVALID_MINOR_UNITS');return BigInt(n);};
const safe=n=>{if(n>BigInt(Number.MAX_SAFE_INTEGER)||n<0n)throw Error('MONEY_OVERFLOW');return Number(n);};
export function financialOracle({currency,precision,lines,couponMinor=0,shippingMinor=0,freeShippingThresholdMinor,taxBps=0}){
 if(!/^[A-Z]{3}$/.test(currency)||![0,2,3].includes(precision)||!Array.isArray(lines)||!lines.length||!Number.isSafeInteger(taxBps)||taxBps<0||taxBps>10000)throw Error('INVALID_FINANCIAL_RULE');
 const subtotal=lines.reduce((sum,l)=>{if(!Number.isSafeInteger(l.quantity)||l.quantity<1)throw Error('INVALID_QUANTITY');return sum+money(l.unitMinor)*BigInt(l.quantity);},0n);
 const discount=money(couponMinor);if(discount>subtotal)throw Error('COUPON_EXCEEDS_SUBTOTAL');
 const net=subtotal-discount;
 const shipping=freeShippingThresholdMinor!==undefined&&net>=money(freeShippingThresholdMinor)?0n:money(shippingMinor);
 // Explicit policy: threshold after discount; tax on net merchandise, half-up.
 const tax=(net*BigInt(taxBps)+5000n)/10000n;
 return {currency,precision,subtotalMinor:safe(subtotal),discountMinor:safe(discount),shippingMinor:safe(shipping),taxMinor:safe(tax),totalMinor:safe(net+shipping+tax)};
}
export function compareFinancial(expected,ui,api){
 return ['currency','precision','subtotalMinor','discountMinor','shippingMinor','taxMinor','totalMinor'].flatMap(field=>['ui','api'].filter(source=>(source==='ui'?ui:api)?.[field]!==expected[field]).map(source=>({field,source,expected:expected[field],actual:(source==='ui'?ui:api)?.[field]??null})));
}
export function simulateRefund(paidMinor,previousMinor,requestedMinor){
 const remaining=money(paidMinor)-money(previousMinor);const requested=money(requestedMinor);
 if(remaining<0n||requested>remaining)throw Error('REFUND_EXCEEDS_REMAINING');
 return {simulated:true,refundMinor:safe(requested),remainingMinor:safe(remaining-requested)};
}
