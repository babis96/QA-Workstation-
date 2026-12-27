import AxeBuilder from '@axe-core/playwright';
export async function auditAccessibility(page,{expectedFocus=[]}={}){
 if(!Array.isArray(expectedFocus)||expectedFocus.length>30||expectedFocus.some(s=>typeof s!=='string'||!s||s.length>100))throw Error('INVALID_FOCUS_ORACLE');
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
 const violations=result.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length}));
 const keyboard=[];
 for(const expected of expectedFocus){
 await page.keyboard.press('Tab');
 const actual=await page.evaluate(()=>document.activeElement?.id||null);
 keyboard.push({expected,actual,status:actual===expected?'passed':'failed'});
 }
 return {violations,keyboard,manualReview:['screen-reader','meaningful-focus-order','zoom-and-reflow','error-announcements'],complianceCertified:false};
}
