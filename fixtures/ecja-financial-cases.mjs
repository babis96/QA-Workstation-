// Approved synthetic contracts only. Amounts are integer EUR minor units.
// Expected values are independent of the commerce implementation.
const expected=(subtotalMinor,discountMinor,shippingMinor,taxMinor,totalMinor,quantity,taxMode='exclusive')=>
 ({currency:'EUR',precision:2,subtotalMinor,discountMinor,shippingMinor,taxMinor,totalMinor,quantity,taxMode});
const line=(sku,quantity)=>['line',sku,quantity];
const coupons=(...codes)=>['coupons',codes];
const variant=(actions,quote,options={})=>({actions,quote,...options});
const cases=[
 ['Quantity multiplication',[variant([line('SKU-DEC',3)],{...expected(3702,0,499,924,5125,3),lines:[{sku:'SKU-DEC',quantity:3,gross:3702,discount:0}]})]],
 ['Coupon valid',[variant([line('SKU-OPEN',2),coupons('SAVE10')],expected(2400,240,499,585,3244,2))]],
 ['Coupon invalid',[variant([line('SKU-OPEN',1),['reject-coupons',['BOGUS'],'SANDBOX_COUPON_INVALID']],expected(1200,0,499,374,2073,1))]],
 ['Coupon expiry per approved fixture',[variant([line('SKU-OPEN',1),['advance',60000],
  ['reject-coupons',['SAVE10'],'SANDBOX_COUPON_INVALID']],expected(1200,0,499,374,2073,1))]],
 ['Coupon stacking per approved rule',[variant([line('SKU-OPEN',2),coupons('SAVE10','FIX500'),
  ['same-coupons',['FIX500','SAVE10']]],expected(2400,740,499,475,2634,2))]],
 ['Discount allocation',[variant([line('SKU-ALLOC-A',1),line('SKU-ALLOC-B',1),coupons('FIX500')],
  {...expected(5000,500,499,1100,6099,2),lines:[
   {sku:'SKU-ALLOC-A',quantity:1,gross:3000,discount:300},
   {sku:'SKU-ALLOC-B',quantity:1,gross:2000,discount:200} ]})]],
 ['VAT inclusive/exclusive rule',[
  variant([line('SKU-OPEN',1)],expected(1200,0,499,374,2073,1)),
  variant([line('SKU-OPEN',1),['delivery','GR','standard']],expected(1200,0,599,348,1799,1,'inclusive'))]],
 ['VAT rounding',[
  variant([line('SKU-DEC',1),line('SKU-ROUND',1)],expected(1268,0,499,388,2155,2),{taxRounding:'line'}),
  variant([line('SKU-DEC',1),line('SKU-ROUND',1)],expected(1268,0,499,389,2156,2),{taxRounding:'order'})]],
 ['Shipping threshold below',[variant([line('SKU-BELOW',1)],expected(4999,0,499,1210,6708,1))]],
 ['Shipping threshold equal',[variant([line('SKU-AT',1)],expected(5000,0,0,1100,6100,1))]],
 ['Shipping threshold above',[variant([line('SKU-ABOVE',1)],expected(5001,0,0,1100,6101,1))]],
 ['Shipping method fee',[variant([line('SKU-OPEN',1),['delivery','IT','express']],expected(1200,0,899,462,2561,1))]],
 ['Currency minor units',[variant([line('SKU-DEC',1)],expected(1234,0,499,381,2114,1))]],
 ...['subtotalMinor','discountMinor','taxMinor','shippingMinor','totalMinor'].map((field,i)=>
  ['UI/API '+['subtotal','discount','VAT','shipping','total'][i]+' parity',
   [variant([line('SKU-OPEN',2),coupons('SAVE10')],expected(2400,240,499,585,3244,2))],field])
];
export function financialCases(){
 return cases.map(([title,variants,field],i)=>({id:'ECJA-T'+String(i+49).padStart(3,'0'),title,
  focus:field??null,variants:structuredClone(variants)}));
}
export function financialCase(id){
 const item=financialCases().find(c=>c.id===id);
 if(!item)throw Error('FINANCIAL_CASE_UNKNOWN');
 return item;
}
