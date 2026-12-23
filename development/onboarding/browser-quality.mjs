export async function repeatNavigation(page,origin,count=3){
 const u=new URL(origin);
 if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||!u.port||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw new Error('loopback required');
 if(!Number.isInteger(count)||count<3||count>9)throw new Error('sample count 3-9 required');
 await page.addInitScript(()=>{
 const values={lcpMs:null,cls:null,inpMs:null};
 const supported=PerformanceObserver.supportedEntryTypes||[];
 if(supported.includes('largest-contentful-paint'))new PerformanceObserver(list=>{for(const e of list.getEntries())values.lcpMs=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
 if(supported.includes('layout-shift')){
 values.cls=0;let start=0,last=0,sum=0;
 new PerformanceObserver(list=>{for(const e of list.getEntries()){if(e.hadRecentInput)continue;if(e.startTime-last>1000||e.startTime-start>5000){start=e.startTime;sum=0;}sum+=e.value;last=e.startTime;values.cls=Math.max(values.cls,sum);}}).observe({type:'layout-shift',buffered:true});
 }
 window.__qaLabVitals=values;
 });
 const samples=[];
 for(let i=0;i<count;i++){
 await page.goto(u.origin,{waitUntil:'load'});
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const sample=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return {ttfbMs:n.responseStart-n.requestStart,loadMs:n.loadEventEnd-n.startTime,...window.__qaLabVitals};});
 samples.push(sample);
 }
 const median={};
 for(const k of Object.keys(samples[0])){const a=samples.map(s=>s[k]);median[k]=a.every(Number.isFinite)?a.sort((x,y)=>x-y)[Math.floor(a.length/2)]:null;}
 return {samples,median,scope:'lab-navigation',inpStatus:'not-measured-no-interaction'};
}
export async function verifyKeyboard(page,expected){
 if(!Array.isArray(expected)||!expected.length||expected.length>30||expected.some(x=>typeof x!=='string'||!x))throw new Error('explicit focus sequence required');
 const observed=[];
 for(const id of expected){await page.keyboard.press('Tab');observed.push(await page.evaluate(()=>document.activeElement?.id||null));}
 return {expected,observed,pass:expected.every((id,i)=>id===observed[i])};
}
