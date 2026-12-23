import {open} from 'node:fs/promises';
import {executeFinancialOnboarding} from './financial-onboarding.mjs';
export async function runExportedPolicy(file,expectedClientId,observe){
 const handle=await open(file,'r');
 let profile;
 try{
 const stat=await handle.stat();
 if(!stat.isFile()||stat.size>16384) throw new Error('invalid policy file');
 const buffer=Buffer.alloc(16385);
 const {bytesRead}=await handle.read(buffer,0,buffer.length,0);
 if(bytesRead>16384) throw new Error('policy too large');
 profile=JSON.parse(buffer.subarray(0,bytesRead).toString('utf8'));
 }finally{await handle.close();}
 if(!expectedClientId||profile.clientId!==expectedClientId) throw new Error('client scope mismatch');
 if(profile.financial?.mode!=='synthetic'||profile.financial?.approved!==true) throw new Error('synthetic approval required');
 return executeFinancialOnboarding(profile,observe);
}
