import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {executeFinancialOnboarding} from './financial-onboarding.mjs';
function createFinancialServer({html,clientId,observe}){
 if(!/^[a-z0-9-]{1,64}$/.test(clientId)||typeof observe!=='function'||typeof html!=='string') throw new Error('invalid local configuration');
 const token=randomBytes(32).toString('hex');
 let busy=false;
 return createServer(async(req,res)=>{
 const send=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(value));};
 const origin='http://127.0.0.1:'+req.socket.localPort;
 if(req.headers.host!==origin.slice(7)) return send(403,{error:'invalid host'});
 if(req.method==='GET'&&req.url==='/'){
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY'});
 return res.end(html.replace('</html>',()=>'<script>window.financialLocalToken='+JSON.stringify(token)+'</script></html>'));
 }
 if(req.method!=='POST'||req.url!=='/financial/run')return send(404,{error:'not found'});
 if(req.headers.origin!==origin||req.headers['x-financial-token']!==token||req.headers['content-type']!=='application/json')return send(403,{error:'invalid request'});
 if(busy)return send(409,{error:'run already active'});
 busy=true;
 try{
 let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>16384){send(413,{error:'too large'});return;}}
 const profile=JSON.parse(body);
 if(profile.clientId!==clientId||profile.financial?.approved!==true||profile.financial?.mode!=='synthetic')return send(403,{error:'scope or approval mismatch'});
 const result=await executeFinancialOnboarding(profile,observe);
 send(200,{ready:result.ready,comparisons:result.rows.length,failures:result.report.stats.unexpected});
 }catch{send(400,{error:'invalid policy or execution failed'});}finally{busy=false;}
 });
}

export async function startFinancialServer(options){
 const server=createFinancialServer(options);
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 return {origin:'http://127.0.0.1:'+server.address().port,close:()=>new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()))};
}
