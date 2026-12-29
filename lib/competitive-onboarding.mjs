import {detectPlatform,discoveryGraph,planTests} from './competitive-discovery.mjs';
import {buildRuleQuestionnaire} from './product-business-rules.mjs';
import {observeDiscovery} from './product-discovery-intelligence.mjs';
const ids=/^[a-z0-9][a-z0-9_-]{0,63}$/;
const fields=['tenantId','orderId','url','locale','currency','checkoutStop','pageTypes','businessOracles','businessRuleDraft','discoverySnapshot','credentialRef','permissionExpiry'];
export function draftOnboarding(input,scope,{pages=[],signals=[]}={}){
 if(typeof input==='string'){if(input.length>65536)throw Error('INVALID_IMPORT');input=JSON.parse(input);}
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!fields.includes(k)))throw Error('INVALID_IMPORT');
 for(const k of ['tenantId','orderId'])if(typeof scope?.[k]!=='string'||!ids.test(scope[k])||input[k]!==scope[k])throw Error('FOREIGN_SCOPE');
 if(typeof input.url!=='string'||input.url.length>2048)throw Error('INVALID_URL');
 const u=new URL(input.url);
 if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash)throw Error('INVALID_URL');
 for(const k of ['locale','currency','checkoutStop'])if(input[k]!==undefined&&(typeof input[k]!=='string'||!input[k].trim()||input[k].length>100))throw Error('INVALID_IMPORT');
 if(input.currency&&!/^[A-Z]{3}$/.test(input.currency))throw Error('INVALID_CURRENCY');
 if(input.locale)Intl.getCanonicalLocales(input.locale);
 if(!Array.isArray(pages)||pages.length>200||!Array.isArray(signals)||signals.length>200||signals.some(s=>typeof s!=='string'||s.length>2048))throw Error('INVALID_OBSERVATIONS');
 const fixture=['127.0.0.1','localhost','[::1]'].includes(u.hostname);
 if(!fixture&&(pages.length||signals.length))throw Error('FIXTURE_ONLY');
 for(const p of pages){if(!p||typeof p.url!=='string'||new URL(p.url,u).origin!==u.origin||!Array.isArray(p.capabilities)||!Array.isArray(p.links)||p.links.length>200||p.links.some(x=>typeof x!=='string'))throw Error('INVALID_OBSERVATIONS');}
 const allowed=['search','filters','product','cart','checkout','account'];
 if(input.pageTypes!==undefined&&(!Array.isArray(input.pageTypes)||input.pageTypes.some(x=>!allowed.includes(x))))throw Error('INVALID_PAGE_TYPES');
 if(input.businessOracles!==undefined&&(!input.businessOracles||typeof input.businessOracles!=='object'||Array.isArray(input.businessOracles)||Object.entries(input.businessOracles).some(([k,v])=>!allowed.includes(k)||typeof v!=='string'||!v.trim()||v.length>1000)))throw Error('INVALID_ORACLES');
 if(input.credentialRef!==undefined&&(typeof input.credentialRef!=='string'||!/^ref:[a-zA-Z0-9_-]{1,64}$/.test(input.credentialRef)))throw Error('INVALID_CREDENTIAL_REFERENCE');
 if(input.permissionExpiry!==undefined&&(typeof input.permissionExpiry!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(input.permissionExpiry)||!Number.isFinite(Date.parse(input.permissionExpiry))||new Date(input.permissionExpiry).toISOString().replace('.000Z','Z')!==input.permissionExpiry))throw Error('INVALID_EXPIRY');
 if(input.businessRuleDraft!==undefined&&(!input.businessRuleDraft||typeof input.businessRuleDraft!=='object'||Array.isArray(input.businessRuleDraft)||Object.keys(input.businessRuleDraft).some(k=>!['observations','answers'].includes(k))))throw Error('INVALID_RULE_DRAFT');
 if(input.discoverySnapshot!==undefined&&!fixture)throw Error('FIXTURE_ONLY');
 const discoveryObservation=input.discoverySnapshot===undefined?null:observeDiscovery(scope,input.discoverySnapshot);
 if(discoveryObservation&&new URL(discoveryObservation.page).origin!==u.origin)throw Error('INVALID_OBSERVATIONS');
 const ruleQuestionnaire=input.businessRuleDraft===undefined?null:buildRuleQuestionnaire(scope,input.businessRuleDraft.observations??[],input.businessRuleDraft.answers??{});
 const graph=fixture?discoveryGraph(u.href,pages):{nodes:[],edges:[],truncated:false};
 const plan=planTests(graph,input.businessOracles??{});
 const exceptions=['authorization','business-oracles',...(!input.permissionExpiry?['permission-expiry-missing']:Date.parse(input.permissionExpiry)<=Date.now()?['permission-expired']:[]),...['locale','currency','checkoutStop'].filter(k=>!input[k]),...(!fixture?['external-execution-blocked']:[])];
 return {scope:{tenantId:scope.tenantId,orderId:scope.orderId},url:u.href,requested:{locale:input.locale??null,currency:input.currency??null,checkoutStop:input.checkoutStop??null,pageTypes:[...new Set(input.pageTypes??[])].sort(),permissionExpiry:input.permissionExpiry??null,credentialReferencePresent:!!input.credentialRef},platform:detectPlatform(signals).platform,graph,plan,exceptions,...(ruleQuestionnaire?{ruleQuestionnaire}:{}),...(discoveryObservation?{discoveryObservation}:{}),executionAuthorized:false,status:'draft'};
}
