import { freeze,digest,assertAdmission,identifier } from './contracts.mjs';
import { observation,summarize } from './results.mjs';
import { validateLocalization } from './localization-spec.mjs';
export function checkLocalization(s){
  validateLocalization(s);
  const checks=[];
  for(const {locale,observed} of s.locales){
    const instant=new Date(s.instant),options={timeZone:s.timezone,calendar:'gregory',numberingSystem:'latn'};
    const expected={
      lang:locale,dir:locale==='ar-SA'?'rtl':'ltr',
      date:new Intl.DateTimeFormat(locale,{...options,year:'numeric',month:'2-digit',day:'2-digit'}).format(instant),
      time:new Intl.DateTimeFormat(locale,{...options,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(instant),
      money:new Intl.NumberFormat(locale,{style:'currency',currency:s.currency,numberingSystem:'latn'}).format(s.amount),
      plural:new Intl.PluralRules(locale).select(s.count),
      storedText:s.text
    };
    for(const field of Object.keys(expected))checks.push({locale,field,match:observed[field]===expected[field]});
  }
  return freeze({checks,mismatches:checks.filter(c=>!c.match).length});
}
export async function executeLocalLocalization({plan,grant,run,isStopped=()=>false}){
  identifier(run);
  if(grant.environment!=='fixture'||plan.cases.some(c=>c.executable&&c.capability!=='localization'))
    throw Error('UQA_LOCALE_DRIVER');
  const results=[],evidence=[];
  for(const c of plan.cases){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,expected:0,comparator:'equals'};
    if(!c.executable||isStopped()){
      results.push(observation({...base,state:'blocked',reason:c.blockedReason||'stopped'}));continue;
    }
    assertAdmission(plan,grant,{url:grant.origin+c.path,action:'validate'});
    const result=checkLocalization(c.scenario);
    const receipt={planDigest:plan.digest,caseId:c.id,checks:result.checks,source:'supplied-snapshot'};
    const id='ev-'+digest(receipt);evidence.push({...receipt,id});
    results.push(observation({...base,actual:result.mismatches,evidence:[id]}));
  }
  return freeze({results,evidence,summary:summarize(results),limitations:['Supplied snapshots compared with local Intl formatting.']});
}
