'use strict';
const {normalizeDomain}=require('./qbe-domain-intelligence.cjs');
function inferLocale(url,html=''){
 const domain=normalizeDomain(url);
 const suffix=domain.split('.').pop();
 const country=({gr:'GR',it:'IT',de:'DE',fr:'FR',uk:'GB'})[suffix]||null;
 const match=html.match(/<html\b[^>]*\blang\s*=\s*["']([a-z]{2,3})(?:-[a-z0-9]+)*["']/i);
 return {countryHint:country,languageHint:match?match[1].toLowerCase():null,verified:false};
}
function freshness(snapshot,asOf,maxDays=180){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(snapshot)||!/^\d{4}-\d{2}-\d{2}$/.test(asOf)||!Number.isSafeInteger(maxDays)||maxDays<0)throw Error('QBE_INVALID_FRESHNESS');
 const a=Date.parse(snapshot),b=Date.parse(asOf);
 if(!Number.isFinite(a)||!Number.isFinite(b)||new Date(a).toISOString().slice(0,10)!==snapshot||new Date(b).toISOString().slice(0,10)!==asOf||a>b)throw Error('QBE_INVALID_FRESHNESS');
 return {ageDays:(b-a)/86400000,status:(b-a)/86400000>maxDays?'stale':'recent',storeOpen:null};
}
function archiveCandidate(url,snapshot,asOf,html=''){
 return {domain:normalizeDomain(url),...inferLocale(url,html),...freshness(snapshot,asOf),mode:'archive-only',liveAuthorized:false,contactAuthorized:false};
}
module.exports={inferLocale,freshness,archiveCandidate};
