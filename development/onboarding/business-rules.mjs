// Synthetic contract: net prices, discount before VAT, shipping threshold on discounted net.
export function expectedCheckout({subtotalCents,discountCents,vatBps,shippingCents,freeShippingThresholdCents}){
 const values=[subtotalCents,discountCents,vatBps,shippingCents,freeShippingThresholdCents];
 if(values.some(v=>!Number.isSafeInteger(v)||v<0)||discountCents>subtotalCents||vatBps>10000) throw new RangeError('invalid checkout contract');
 const net=BigInt(subtotalCents)-BigInt(discountCents);
 const shipping=net>=BigInt(freeShippingThresholdCents)?0n:BigInt(shippingCents);
 const vat=((net+shipping)*BigInt(vatBps)+5000n)/10000n;
 const total=net+shipping+vat;
 if(total>BigInt(Number.MAX_SAFE_INTEGER)) throw new RangeError('total overflow');
 return {netCents:Number(net),shippingCents:Number(shipping),vatCents:Number(vat),totalCents:Number(total)};
}
