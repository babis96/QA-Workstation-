export function validateSiteDiscovery(s,allowed){
  if(!s||Object.keys(s).sort().join(',')!=='allowedPaths,expectedPaths,maxPages,sitemaps,startPath,version'||s.version!==1||
    !Number.isSafeInteger(s.maxPages)||s.maxPages<1||s.maxPages>20||
    !Array.isArray(s.allowedPaths)||!s.allowedPaths.length||s.allowedPaths.length>100||
    !Array.isArray(s.sitemaps)||s.sitemaps.length>3||!Array.isArray(s.expectedPaths)||
    !s.expectedPaths.length||s.expectedPaths.length>20)throw Error('UQA_DISCOVERY_SCENARIO');
  const paths=[s.startPath,...s.sitemaps,...s.expectedPaths,...s.allowedPaths];
  for(const p of paths)if(typeof p!=='string'||!allowed.includes(p))throw Error('UQA_DISCOVERY_SCOPE');
  if(new Set(s.allowedPaths).size!==s.allowedPaths.length||!s.allowedPaths.includes(s.startPath)||
    s.expectedPaths.some(p=>!s.allowedPaths.includes(p))||s.sitemaps.some(p=>s.allowedPaths.includes(p))||
    new Set(s.sitemaps).size!==s.sitemaps.length||new Set(s.expectedPaths).size!==s.expectedPaths.length||
    s.expectedPaths.length>s.maxPages||s.sitemaps.includes(s.startPath))throw Error('UQA_DISCOVERY_SCENARIO');
  return true;
}
