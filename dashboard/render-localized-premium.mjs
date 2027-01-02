// Project the supplied translations for rendering. The source evidence remains unchanged.
import {renderPremium} from './premium-report.mjs';
import {projectPremiumJourney} from './premium-journey-projection.mjs';
import {projectPremiumPriorities} from './premium-priority-projection.mjs';
import {projectStructuredFindings} from './premium-structured-findings.mjs';
const narrative=['title','context','steps','expected','actual','impact','location'];
export function renderLocalizedPremium(data,lang='en',{reviewDesk}={}){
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
 const projected={...data,manual};
 const rejected=new Set((reviewDesk?.rows??[]).filter(row=>row.state==='rejected').map(row=>row.findingId));
 const reportData=rejected.size?{...projected,observedFindings:projected.observedFindings?.filter(f=>!rejected.has(f.findingId))}:projected;
 const structured=Array.isArray(data.observedFindings)&&data.observedFindings.length>0&&
  data.observedFindings.every(f=>typeof f.findingId==='string'&&/^[a-f0-9]{64}$/.test(f.findingId))&&data.manual.length===0;
 const html=projectStructuredFindings(projectPremiumJourney(renderPremium(reportData,lang),reportData,lang),reportData,lang,{structured});
 return reviewDesk?projectPremiumPriorities(html,projected,lang,reviewDesk):html;
}
