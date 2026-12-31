// The primary client files must be the same reviewed localized premium render.
// The generic dashboard remains an internal staging artifact.
export function clientDeliverySource(name,lang){
 if(!['el','en'].includes(lang))throw Error('CLIENT_DELIVERY_LANGUAGE_INVALID');
 const premium='premium-'+lang;
 const files={'index.html':premium+'.html','report.pdf':premium+'.pdf',
  [premium+'.html']:premium+'.html',[premium+'.pdf']:premium+'.pdf'};
 if(!Object.hasOwn(files,name))throw Error('CLIENT_DELIVERY_FILE_INVALID');
 return files[name];
}

export function assertClientDeliveryLayout(manifest){
 const lang=manifest?.premiumLanguage,files=manifest?.files;
 if(!['el','en'].includes(lang)||!files||typeof files!=='object')
  throw Error('CLIENT_DELIVERY_PREMIUM_REQUIRED');
 for(const [primary,localized] of [['index.html','premium-'+lang+'.html'],
  ['report.pdf','premium-'+lang+'.pdf']]){
  if(typeof files[localized]!=='string'||!/^[a-f0-9]{64}$/.test(files[localized])||
   files[primary]!==files[localized])throw Error('CLIENT_DELIVERY_LAYOUT_MISMATCH');
 }
 return true;
}
