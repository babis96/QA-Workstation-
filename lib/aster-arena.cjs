const fs = require('node:fs');
const CHECKS=['catalog','http','content','accessibility','layout','pricing','checkout','inventory','identity','privacy','payments'];
const HOSTED='https://aster-qa-eshop-lab.anast-stathopoulos.chatgpt.site';
function validateOrigin(value) {
  const u=new URL(value);
  if(u.username||u.password||u.pathname!=='/'||u.search||u.hash ||
    !(u.origin===HOSTED || u.protocol==='http:'&&u.hostname==='127.0.0.1'&&!!u.port))
    throw Error('Only the owned Aster site or an explicit numeric loopback port is allowed');
  return u.origin;
}
function validatePlan(p,origin) {
  if(!p||p.version!==1||!Array.isArray(p.targets)||!p.targets.length||p.targets.length>100)throw Error('Invalid public plan');
  const ids=new Set();
  for(const t of p.targets) {
    if(!t||!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(t.caseId)||ids.has(t.caseId)||
      t.url!==origin+'/arena/t/'+t.caseId||t.api!==origin+'/api/arena/target/'+t.caseId)throw Error('Target outside approved scope');
    ids.add(t.caseId);
  }
  return p;
}
function readPlan(file,origin) {return validatePlan(JSON.parse(fs.readFileSync(file,'utf8')),origin);}
// Only known discovery failures justify blocking the native search journey.
// Unknown responses must still fail through the original test.
function checkoutDiscoveryBlocker(status,body,target){
  if(status===503&&body?.error?.code==='CATALOG_UNAVAILABLE')return 'CATALOG_UNAVAILABLE';
  if(status<200||status>=300||!Array.isArray(body?.products))return null;
  const lamp=body.products.find(p=>p?.sku==='L10');
  if(!lamp)return null;
  try{
    const url=new URL(lamp.href,target);
    if(url.origin!==new URL(target).origin||url.searchParams.get('sku')!=='L10')return 'BROKEN_PRODUCT_LINK';
  }catch{return 'BROKEN_PRODUCT_LINK';}
  return null;
}
function normalize(plan,events,nativeByCase,directByCase={}) {
  return plan.targets.map(t=>{
    const checks=CHECKS.map(id=>{
      const matching=events.filter(e=>e.caseId===t.caseId&&e.group===id);
      let status=!matching.length?'not_run':matching.some(x=>x.status==='blocked')?'blocked':
        matching.some(x=>x.status==='fail')?'fail':'pass';
      if(id==='checkout'&&nativeByCase&&nativeByCase[t.caseId]!=='passed'&&status==='pass') {
        const discoveryBlocked=events.some(e=>e.caseId===t.caseId&&e.group==='catalog'&&
          (e.findings||[]).some(f=>['catalog_500','broken_product_link'].includes(f.code)));
        if(!discoveryBlocked||directByCase[t.caseId]!=='passed')status='blocked';
      }
      return {id,status};
    });
    const findings=[];
    for(const e of events.filter(e=>e.caseId===t.caseId))for(const f of e.findings||[])
      if(!findings.some(x=>x.code===f.code))findings.push({code:f.code,evidence:String(f.evidence).slice(0,2000)});
    const status=findings.length?'fail':checks.every(c=>c.status==='pass')?'pass':'inconclusive';
    return {caseId:t.caseId,status,findings,checks};
  });
}

exports.CHECKS=CHECKS;
exports.HOSTED=HOSTED;
exports.validateOrigin=validateOrigin;
exports.validatePlan=validatePlan;
exports.readPlan=readPlan;
exports.checkoutDiscoveryBlocker=checkoutDiscoveryBlocker;
exports.normalize=normalize;
