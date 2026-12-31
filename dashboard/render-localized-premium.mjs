// Project the supplied translations for rendering. The source evidence remains unchanged.
import {renderPremium} from './premium-report.mjs';
const narrative=['title','context','steps','expected','actual','impact','location'];
export function renderLocalizedPremium(data,lang='en'){
 if(!Array.isArray(data?.manual))throw Error('INVALID_REPORT_MANUAL');
 const manual=data.manual.map(record=>{
  const translated=record.translations?.[lang];
  if(!translated||typeof translated!=='object')return record;
  const projected={...record};
  for(const key of narrative)if(typeof translated[key]==='string'&&translated[key].trim())
   projected[key]=translated[key];
  const supplied=narrative.filter(key=>typeof record[key]==='string'&&record[key].trim());
  if(supplied.every(key=>typeof translated[key]==='string'&&translated[key].trim()))projected.sourceLanguage=lang;
  return projected;
 });
 return renderPremium({...data,manual},lang);
}
