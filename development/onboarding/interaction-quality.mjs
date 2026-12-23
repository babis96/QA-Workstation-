export async function interactionTiming(page,selector){
 const supported=await page.evaluate(()=>PerformanceObserver.supportedEntryTypes.includes('event'));
 if(!supported)return {status:'unsupported',inpMs:null};
 await page.evaluate(()=>{window.__qaEvents=[];window.__qaObserver=new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.interactionId)window.__qaEvents.push({id:e.interactionId,duration:e.duration});});window.__qaObserver.observe({type:'event',durationThreshold:16});});
 try{
 await page.locator(selector).click();
 await page.waitForTimeout(250);
 return await page.evaluate(()=>{const events=window.__qaEvents;return {status:events.length?'lab-interaction':'no-observed-entry',inpMs:events.length?Math.max(...events.map(e=>e.duration)):null,events};});
 }finally{await page.evaluate(()=>window.__qaObserver.disconnect());}
}
export async function keyboardEscape(page,start,exit,maxTabs=6){
 if(!Number.isInteger(maxTabs)||maxTabs<1||maxTabs>30)throw new Error('invalid tab bound');
 await page.locator(start).focus();
 const observed=[];
 for(let i=0;i<maxTabs;i++){await page.keyboard.press('Tab');const id=await page.evaluate(()=>document.activeElement?.id||null);observed.push(id);if(id===exit)return {pass:true,observed};}
 return {pass:false,observed};
}
export async function focusIndicator(page,selector){
 const el=page.locator(selector);
 const style=()=>el.evaluate(e=>{const s=getComputedStyle(e);return {outline:s.outlineStyle,outlineWidth:parseFloat(s.outlineWidth),outlineColor:s.outlineColor,shadow:s.boxShadow};});
 const before=await style();
 await page.keyboard.press('Tab');
 const focused=await el.evaluate(e=>e===document.activeElement);
 const after=await style();
 const outline=after.outline!=='none'&&after.outlineWidth>0&&after.outlineColor!=='transparent'&&after.outlineColor!=='rgba(0, 0, 0, 0)';
 return {focused,before,after,status:focused&&(outline||after.shadow!=='none'&&after.shadow!==before.shadow)?'indicator-detected':'review-required'};
}
