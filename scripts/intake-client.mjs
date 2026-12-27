import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import {randomUUID} from 'node:crypto';
import {validSlug} from '../dashboard/report-contract.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
function argVal(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 && i + 1 < process.argv.length ? process.argv[i + 1] : null;
}
const nonInteractive = process.argv.includes('--non-interactive');
let slug = argVal('--slug') || '';
let name = argVal('--name') || '';
let baseUrl = argVal('--base-url') || '';
let apiProductPath = argVal('--product') || '';
let apiListPath = argVal('--list') || '';
let notFoundPath = argVal('--not-found') || '';
let healthPath = argVal('--health') || '';
if (!nonInteractive) {
  const rl = readline.createInterface({ input, output });
  try {
    if (!slug) slug = (await rl.question('Client slug (px demo-shop): ')).trim();
    if (!name) name = (await rl.question('Client name: ')).trim();
    if (!baseUrl) baseUrl = (await rl.question('Base URL (https://...): ')).trim();
    if (!apiProductPath) apiProductPath = (await rl.question('Sample JSON endpoint [/products/1]: ')).trim();
    if (!apiListPath) apiListPath = (await rl.question('List JSON endpoint [/products?limit=3]: ')).trim();
    if (!notFoundPath) notFoundPath = (await rl.question('404 check endpoint [/products/99999999]: ')).trim();
    if (!healthPath) healthPath = (await rl.question('Health endpoint (empty if none): ')).trim();
  } finally {
    rl.close();
  }
}
slug = (slug || 'local-demo').trim();
name = (name || slug).trim();
baseUrl = (baseUrl || 'https://fakestoreapi.com').trim();
apiProductPath = (apiProductPath || '/products/1').trim();
apiListPath = (apiListPath || '/products?limit=3').trim();
notFoundPath = (notFoundPath || '/products/99999999').trim();
healthPath = healthPath.trim();
if(!validSlug(slug)||name.length>200)throw Error('INTAKE_SCOPE_INVALID');
let base;
try{base=new URL(baseUrl);}catch{throw Error('INTAKE_URL_INVALID');}
if(!['http:','https:'].includes(base.protocol)||base.username||base.password||base.search||base.hash)
 throw Error('INTAKE_URL_INVALID');
for(const route of [apiProductPath,apiListPath,notFoundPath,...(healthPath?[healthPath]:[])]){
 let url;try{url=new URL(route,base);}catch{throw Error('INTAKE_PATH_INVALID');}
 if(!route.startsWith('/')||route.startsWith('//')||url.origin!==base.origin||url.username||url.password||url.hash)
  throw Error('INTAKE_PATH_INVALID');
}
const cfg={slug,name,createdAt:new Date().toISOString(),mode:'readonly',baseUrl,healthPath,
 checks:{product:apiProductPath,list:apiListPath,notFound:notFoundPath},gates:{failOnMissingHeaders:false}};
assertClientArtifactValues(cfg);
const root=path.resolve(process.env.QA_ENG_DIR||path.join(process.cwd(),'engagements'));
fs.mkdirSync(root,{recursive:true,mode:0o700});
if(path.relative(root,fs.realpathSync(root))!=='')throw Error('INTAKE_PATH_INVALID');
const dir=path.join(root,slug);
fs.mkdirSync(dir,{recursive:true,mode:0o700});
if(fs.lstatSync(dir).isSymbolicLink()||path.relative(dir,fs.realpathSync(dir))!=='')throw Error('INTAKE_PATH_INVALID');
const file=path.join(dir,'client-config.json');
try{
 const stat=fs.lstatSync(file);
 if(!stat.isFile()||stat.isSymbolicLink()||stat.nlink!==1)throw Error('INTAKE_PATH_INVALID');
}catch(error){if(error.code!=='ENOENT')throw error;}
const temp=path.join(dir,'.client-config-'+randomUUID()+'.tmp');
try{
 fs.writeFileSync(temp,JSON.stringify(cfg,null,2)+'\n',{flag:'wx',mode:0o600});
 fs.renameSync(temp,file);
}finally{fs.rmSync(temp,{force:true});}
console.log('Saved:',file);
