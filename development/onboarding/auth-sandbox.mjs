import http from 'node:http';
export async function testSandboxAuth(origin,path){
 const base=new URL(origin);
 if(base.protocol!=='http:'||base.hostname!=='127.0.0.1'||!base.port||base.username||base.password||base.pathname!=='/'||base.search||base.hash) throw new Error('loopback required');
 if(typeof path!=='string'||!path.startsWith('/')||path.startsWith('//')||/[\\?#]/.test(path)) throw new Error('invalid path');
 const url=new URL(path,base);
 if(url.origin!==base.origin) throw new Error('origin mismatch');
 const results=[];
 for(const [name,token,expected] of [['missing',null,401],['invalid','fixture-invalid',401],['valid','fixture-valid',200]]){
 const status=await new Promise((resolve,reject)=>{
 const req=http.request(url,{method:'GET',agent:false,headers:token?{Authorization:'Bearer '+token}:{}},res=>{resolve(res.statusCode);res.destroy();});
 const timer=setTimeout(()=>req.destroy(new Error('timeout')),3000);
 req.on('close',()=>clearTimeout(timer));req.on('error',reject);req.end();
 });
 results.push({name,status,expected,pass:status===expected});
 }
 return results;
}
