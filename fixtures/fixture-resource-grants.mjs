// Explicit permissions for the controlled test fixtures only.
export function fixtureResourceGrants(kind){
 const paths=kind==='t013'?['/','/product/t42']:kind==='cart'?['/','/cart']:null;
 const api=kind==='t013'?'/api/product/t42':kind==='cart'?'/api/quote':null;
 if(!paths)throw Error('UNKNOWN_FIXTURE_GRANTS');
 return [
  ...['preflight','execution'].flatMap(purpose=>paths.map((path,i)=>({
   id:purpose+'_page_'+i,purpose,kind:'page',path,methods:['GET'],maxUses:200
  }))),
  {id:'execution_api',purpose:'execution',kind:'api',path:api,methods:['GET'],maxUses:200}
 ];
}
