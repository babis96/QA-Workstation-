import AxeBuilder from '@axe-core/playwright';
import accessibilityEvidence from './accessibility-evidence.cjs';
const {targetDigest,normalizeViolations}=accessibilityEvidence;
export async function auditAccessibility(page,{expectedFocus=[]}={}){
 if(!Array.isArray(expectedFocus)||expectedFocus.length>30||expectedFocus.some(s=>typeof s!=='string'||!s||s.length>100))throw Error('INVALID_FOCUS_ORACLE');
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
 if(result.violations.some(v=>v.nodes.length>1000))throw Error('ACCESSIBILITY_TOO_MANY_ELEMENTS');
 const targets=result.violations.flatMap(v=>v.nodes.map(n=>n.target));
 // Structural paths contain no text, IDs, classes or form values. Frame and
 // shadow targets remain unresolved when a main-document path cannot be read.
 const paths=await page.evaluate(targets=>targets.map(target=>{
  if(!Array.isArray(target)||target.length!==1||typeof target[0]!=='string')return null;
  let element;
  try{element=document.querySelector(target[0]);}catch{return null;}
  if(!element)return null;
  const steps=[];
  while(element&&element!==document.documentElement&&steps.length<30){
   const tag=element.localName;
   if(!/^[a-z][a-z0-9-]*$/.test(tag)||!element.parentElement)return null;
   const siblings=[...element.parentElement.children].filter(x=>x.localName===tag);
   steps.unshift(tag+':nth-of-type('+(siblings.indexOf(element)+1)+')');
   element=element.parentElement;
  }
  return element===document.documentElement?'html'+steps.map(s=>' > '+s).join(''):null;
 }),targets);
 let index=0;
 const violations=normalizeViolations(result.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length,
  elements:v.nodes.map(n=>({targetSha256:targetDigest(n.target),path:paths[index++]}))})));
 const keyboard=[];
 for(const expected of expectedFocus){
  await page.keyboard.press('Tab');
  const actual=await page.evaluate(()=>document.activeElement?.id||null);
  keyboard.push({expected,actual,status:actual===expected?'passed':'failed'});
 }
 return {violations,keyboard,manualReview:['screen-reader','meaningful-focus-order','zoom-and-reflow','error-announcements'],complianceCertified:false};
}
