const charters=Object.freeze([
 {id:'navigation',task:'Find a product from the home page',focus:'Navigation clarity and discoverability'},
 {id:'product-confidence',task:'Review product information before purchase',focus:'Information clarity and trust'},
 {id:'checkout-clarity',task:'Review checkout without submitting an order',focus:'Cost transparency and form clarity'},
 {id:'recovery',task:'Review recovery guidance in an approved fixture',focus:'Error clarity and recovery'}
].map(Object.freeze));
export function exploratoryPlan(){return charters.map(c=>({...c,status:'untested',executionAuthorized:false}));}
export function recordExploratory(input){
 if(!input||!charters.some(c=>c.id===input.charterId)||!['passed','failed','blocked'].includes(input.status)||!Array.isArray(input.steps)||input.steps.length<1||input.steps.length>30)throw Error('INVALID_EXPLORATORY_RECORD');
 const field=(v,max)=>{if(typeof v!=='string'||!v.trim()||v.length>max)throw Error('INVALID_OPERATOR_TEXT');return v.trim();};
 const steps=input.steps.map(v=>field(v,500));
 const expected=field(input.expected,2000),actual=field(input.actual,2000);
 const impact=input.status==='failed'?field(input.impact,2000):null;
 return {charterId:input.charterId,status:input.status,steps,expected,actual,impact,source:'operator-reported',independentlyVerified:false,executionAuthorized:false};
}
