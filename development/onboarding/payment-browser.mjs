import {apiReport} from './api-report.mjs';
export async function verifyPaymentJourney(page,origin,site){
 const u=new URL(origin);
 if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||!u.port||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw new Error('loopback fixture required');
 const results=[];
 for(const outcome of ['approved','declined']){
 await page.goto(u.origin+'/?outcome='+outcome);
 const findings=[];
 for(let attempt=0;attempt<2;attempt++){
 await page.getByRole('button',{name:'Pay fixture'}).click();
 const status=await page.locator('#status').textContent();
 if(status!==(outcome==='approved'?'paid':'declined'))findings.push({code:'PAYMENT-STATUS',path:outcome+'/attempt-'+(attempt+1)});
 }
 const evidence=await page.locator('#evidence').textContent();
 const events=JSON.parse(evidence);
 const expected=outcome==='approved'?['paid','confirmation-captured']:['declined'];
 if(JSON.stringify(events)!==JSON.stringify(expected))findings.push({code:'PAYMENT-EVENT-MISMATCH',path:outcome+' expected '+expected.join(',')+' observed '+events.join(',')});
 results.push({method:'PAYMENT',path:outcome,status:200,pass:findings.length===0,findings,projectName:page.context().browser().browserType().name()});
 }
 return {results,report:apiReport({results},site)};
}
