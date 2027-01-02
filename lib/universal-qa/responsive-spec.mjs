const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(',')===k;
export function validateResponsiveScenario(s){
  if(!keys(s,'version,viewports')||s.version!==1||!Array.isArray(s.viewports)||
    !s.viewports.length||s.viewports.length>8)throw Error('UQA_RESPONSIVE_SCENARIO');
  const seen=new Set();
  for(const v of s.viewports){
    if(!keys(v,'height,maxClippedControls,maxHorizontalOverflow,width')||
      !Number.isSafeInteger(v.width)||v.width<240||v.width>3840||
      !Number.isSafeInteger(v.height)||v.height<200||v.height>2160||
      !Number.isSafeInteger(v.maxHorizontalOverflow)||v.maxHorizontalOverflow<0||v.maxHorizontalOverflow>1000||
      !Number.isSafeInteger(v.maxClippedControls)||v.maxClippedControls<0||v.maxClippedControls>1000||
      seen.has(v.width+'x'+v.height))throw Error('UQA_RESPONSIVE_VIEWPORT');
    seen.add(v.width+'x'+v.height);
  }
  return true;
}
