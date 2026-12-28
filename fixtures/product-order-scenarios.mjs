// Synthetic order scenarios. Expected findings are specified independently
// of the storefront's injected values.
const rows=[
 ['product_healthy',0,'/product',{},[]],
 ['cart_ui_total',0,'/cart',{uiTotal:2399},['ui:totalMinor']],
 ['checkout_api_total',1,'/checkout',{apiTotal:2398},['api:totalMinor']],
 ['product_ui_stock',1,'/product',{uiStock:4},['ui:stock']],
 ['category_api_stock',2,'/category',{apiStock:4},['api:stock']],
 ['cart_both_totals',2,'/cart',{uiTotal:2398,apiTotal:2398},['ui:totalMinor','api:totalMinor']],
 ['product_both_stock',3,'/product',{uiStock:4,apiStock:4},['ui:stock','api:stock']],
 ['category_healthy',3,'/category',{},[]],
 ['checkout_ui_values',4,'/checkout',{uiTotal:2300,uiStock:3},['ui:totalMinor','ui:stock']],
 ['cart_api_values',4,'/cart',{apiTotal:2300,apiStock:3},['api:totalMinor','api:stock']],
 ['product_split_values',5,'/product',{uiTotal:2390,apiStock:2},['ui:totalMinor','api:stock']],
 ['category_split_values',5,'/category',{apiTotal:2390,uiStock:2},['api:totalMinor','ui:stock']],
 ['checkout_healthy',6,'/checkout',{},[]],
 ['product_theme_total',6,'/product',{uiTotal:2200},['ui:totalMinor']],
 ['cart_theme_stock',7,'/cart',{apiStock:0},['api:stock']],
 ['checkout_mixed_total',7,'/checkout',{uiTotal:2390,apiTotal:2390,uiStock:1},['ui:totalMinor','api:totalMinor','ui:stock']],
 ['category_mixed_stock',8,'/category',{uiStock:2,apiStock:2,apiTotal:2100},['ui:stock','api:stock','api:totalMinor']],
 ['cart_healthy',8,'/cart',{},[]],
 ['checkout_distinct_totals',9,'/checkout',{uiTotal:2399,apiTotal:2397},['ui:totalMinor','api:totalMinor']],
 ['product_distinct_stock',9,'/product',{uiStock:4,apiStock:3},['ui:stock','api:stock']]
];
export const orderScenarios=rows.map(([id,theme,path,fault,findings])=>
 Object.freeze({id,theme,path,fault:Object.freeze(fault),findings:Object.freeze(findings),
  status:findings.length?'unexpected':'expected'}));
export function scenarioResourceGrants(path){
 if(!['/product','/cart','/checkout','/category'].includes(path))throw Error('INVALID_SCENARIO_PATH');
 return [
  ...['preflight','execution'].flatMap(purpose=>['/',path].map((route,i)=>({
   id:purpose+'_page_'+i,purpose,kind:'page',path:route,methods:['GET'],maxUses:200
  }))),
  {id:'execution_api',purpose:'execution',kind:'api',path:'/api/quote',methods:['GET'],maxUses:200}
 ];
}
export const scenarioCase=scenario=>({id:scenario.id,path:scenario.path,selector:'#total',
 business:{oracleRef:'cart-quote-v1',expected:{totalMinor:2400,stock:5},
  uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'}});
