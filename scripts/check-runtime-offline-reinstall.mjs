import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const sha=b=>createHash('sha256').update(b).digest('hex');
function run(args,cwd,env){
 const r=spawnSync('npm',args,{cwd,env,encoding:'utf8',timeout:180000,maxBuffer:16000000});
 if(r.error||r.signal||r.status!==0)throw Error('OFFLINE_NPM_FAILED');
 return r.stdout.trim();
}
let tmp;
try{
 if(process.versions.node.split('.')[0]!=='24')throw Error('NODE24_REQUIRED');
 const cache=run(['config','get','cache'],root,process.env);
 if(!path.isAbsolute(cache))throw Error('NPM_CACHE_REQUIRED');
 tmp=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-reinstall-'));
 const hashes=[];
 for(let i=1;i<=2;i++){
  const dir=path.join(tmp,String(i)),home=path.join(tmp,'home-'+i);
  fs.mkdirSync(dir,{mode:0o700});fs.mkdirSync(home,{mode:0o700});
  for(const name of ['package.json','package-lock.json'])fs.copyFileSync(path.join(root,name),path.join(dir,name));
  const env={...process.env,HOME:home};
  run(['ci','--cache',cache,'--offline','--ignore-scripts','--no-audit','--no-fund'],dir,env);
  const tree=JSON.parse(run(['ls','--all','--json'],dir,env));delete tree.path;
  hashes.push(sha(JSON.stringify(tree)));
 }
 if(hashes[0]!==hashes[1])throw Error('DEPENDENCY_TREE_MISMATCH');
 console.log(JSON.stringify({scope:'isolated-offline-npm',status:'PASS',installs:2,
  lockSha256:sha(fs.readFileSync(path.join(root,'package-lock.json'))),treeSha256:hashes[0]},null,2));
}catch(e){console.error(/^[A-Z_]+$/.test(e.message)?e.message:'REINSTALL_CHECK_FAILED');process.exitCode=2;}
finally{if(tmp)fs.rmSync(tmp,{recursive:true,force:true});}
