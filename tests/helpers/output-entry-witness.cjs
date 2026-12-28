'use strict';
// This preload is used only by the isolated historical-output auditor.
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const root=path.resolve(__dirname,'../..');
const dir=process.env.NODE_V8_COVERAGE;
try{
 const parent=path.dirname(dir||''),tmp=fs.realpathSync(process.platform==='linux'?'/tmp':os.tmpdir());
 if(typeof dir!=='string'||path.dirname(parent)!==tmp||
  !/^qa-output-coverage-[A-Za-z0-9]{6}$/.test(path.basename(parent))||
  !/^suite-[A-Za-z0-9]{6}$/.test(path.basename(dir)))return;
 for(const p of [parent,dir]){
  const st=fs.lstatSync(p);
  if(!st.isDirectory()||st.isSymbolicLink()||(st.mode&0o077)!==0||
   (typeof process.getuid==='function'&&st.uid!==process.getuid())||fs.realpathSync(p)!==p)return;
 }
 // Tests often deliberately pass a minimal child environment. Forward only
 // the auditor's two variables to Node children, preserving all other isolation.
 const cp=require('node:child_process'),mod=require('node:module');
 for(const method of ['spawn','spawnSync']){
  const original=cp[method];
  cp[method]=function(...args){
   if(args[0]===process.execPath||args[0]==='node'){
    const index=Array.isArray(args[1])?2:1,options=args[index]||{};
    if(options&&typeof options==='object'&&options.env){
     args[index]={...options,env:{...options.env,NODE_V8_COVERAGE:dir,NODE_OPTIONS:process.env.NODE_OPTIONS}};
    }
   }
   return original.apply(this,args);
  };
 }
 mod.syncBuiltinESMExports();
 if(!process.argv[1]||process.execArgv.some(arg=>/^(?:-e|-p|--eval|--print)(?:$|=)/.test(arg)))return;
 const entry=path.relative(root,path.resolve(process.argv[1])).split(path.sep).join('/');
 if(!entry||entry.startsWith('../')||path.isAbsolute(entry))return;
 fs.writeFileSync(path.join(dir,'entry-'+process.pid+'.entry'),entry,{flag:'wx',mode:0o600});
}catch{ /* Missing witnesses fail the auditor. */ }
