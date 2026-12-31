const PRICE_CASES=[
  ['below-shipping','E49','',{subtotal:4999,discount:0,net:4999,vat:1200,shipping:490,total:6689}],
  ['at-shipping','E50','',{subtotal:5000,discount:0,net:5000,vat:1200,shipping:0,total:6200}],
  ['above-shipping','E51','',{subtotal:5001,discount:0,net:5001,vat:1200,shipping:0,total:6201}],
  ['discount-threshold','E49','WELCOME10',{subtotal:4999,discount:500,net:4499,vat:1080,shipping:490,total:6069}],
  ['free-shipping','E49','FREESHIP',{subtotal:4999,discount:0,net:4999,vat:1200,shipping:0,total:6199}]
];
function siteFor(t) {
  const base=new URL(t.url),api=new URL(t.api);
  if(base.origin!==api.origin||!/^\/arena\/t\/[a-f0-9-]{36}$/.test(base.pathname))throw Error('Invalid target');
  const page=(view,sku)=>base.pathname+'?'+new URLSearchParams({view,...(sku?{sku}:{})});
  return {
    name:'aster-'+t.caseId,baseURL:base.href+'?view=shop',client:'aster-lab',environment:'staging',
    search:'#search',searchTerm:'L10',product:'.product-name',addToCart:'#add',cartPath:page('cart'),checkout:'#checkout',
    performance:{paths:[page('shop')]},weight:{paths:[page('shop')]},crawl:{max:5},
    login:{path:page('account'),user:'form[data-action=login] [name=email]',pass:'form[data-action=login] [name=password]',submit:'form[data-action=login] button',
      success:'[data-signout]',error:'[role=alert]',negative:true},
    pages:[{path:page('shop'),status:200,lang:'en',heading:'Workspace essentials',visible:['#search','.arena-store-hero']},
      {path:page('product','L10'),status:200,lang:'en',heading:'Studio Lamp',visible:['#variant','#add']}],
    pricing:{rule:'Aster synthetic EUR, VAT 24%, half-up, shipping EUR 4.90 below net EUR 50',
      cases:PRICE_CASES.map(([id,sku,coupon,expected])=>({id,sku,coupon,quantity:1,expected,page:page('pricing',sku),api:api.pathname+'/quote'})),
      selectors:{subtotal:'#subtotal',discount:'#discount',net:'#net',vat:'#vat',shipping:'#shipping',total:'#total',
        quantity:'#quantity',coupon:'#coupon',apply:'#apply',ready:'#ready'}},
    journeyA11y:{menu:'nav[aria-label=Main] a',variant:'#variant'},
    api:[{path:api.pathname+'/catalog',status:200,maxMs:2000,fields:[{path:'currency',type:'string',equals:'EUR'},{path:'products',type:'array'}]},
      {path:api.pathname+'/quote?sku=E50',status:200,maxMs:2000,fields:[{path:'currency',equals:'EUR'},{path:'total',type:'number'}]}]
  };
}
exports.siteFor=siteFor;
// Counts for the pinned, unmodified Workstation suites and this generated scope.
const EXPECTED_SUITES={smoke:4,pages:12,pricing:5,accessibility:1,responsive:1,api:2,'journey-a11y':3};
const EXTENDED_SUITES={...EXPECTED_SUITES,performance:1,weight:1,crawl:1,seo:2,login:2};
function nativeEvidenceComplete(report,targets,extended=false){
  const expected=extended?EXTENDED_SUITES:EXPECTED_SUITES;
  if(!report||report.globalErrors||!report.cases||Object.keys(report.cases).length!==targets.length)return false;
  return targets.every(({caseId})=>{
    const suites=report.cases[caseId];
    if(!suites||Object.keys(suites).length!==Object.keys(expected).length)return false;
    return Object.entries(expected).every(([name,count])=>{
      const s=suites[name];
      return s&&Array.isArray(s.checks)&&s.checks.length===count&&
        s.passed+s.failed===count&&!s.skipped&&!s.timedOut&&!s.interrupted;
    });
  });
}
exports.EXPECTED_SUITES=EXPECTED_SUITES;
exports.EXTENDED_SUITES=EXTENDED_SUITES;
exports.nativeEvidenceComplete=nativeEvidenceComplete;
