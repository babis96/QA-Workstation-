import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {pdfParserPython,pdfParserScript} from './client-pdf-parser-runtime.mjs';

function command(name,args){
 const r=spawnSync(name,args,{encoding:'utf8',timeout:5000,env:process.env,windowsHide:true});
 const output=(r.stdout||r.stderr||'').trim().slice(0,1000);
 // Poppler's pdfdetach prints its version and exits 99 when no PDF is supplied.
 const detachVersion=name==='pdfdetach'&&args.length===1&&args[0]==='-v'&&
  r.status===99&&/^pdfdetach version \d+\.\d+(?:\.\d+)?(?:\s|$)/.test(output);
 return {ok:(r.status===0||detachVersion)&&!r.error&&!r.signal,output};
}
function executable(file){
 if(typeof file!=='string'||!path.isAbsolute(file))return false;
 try{fs.accessSync(file,fs.constants.X_OK);return fs.statSync(file).isFile();}catch{return false;}
}
export function auditRuntime({root=process.cwd(),nodeVersion=process.versions.node,
 probe=command,isExecutable=executable,loadBrowsers}={}){
 const issues=[],warnings=[];
 const read=name=>{try{return JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));}catch{return null;}};
 const pkg=read('package.json'),lock=read('package-lock.json');
 const lockVersion=lock?.lockfileVersion??null;
 const pinned=lock?.packages?.['node_modules/playwright']?.version??null;
 const nodeOK=/^24\.\d+\.\d+$/.test(nodeVersion);
 if(!nodeOK)issues.push('NODE_24_REQUIRED');
 if(!pkg||!lock||!Number.isSafeInteger(lockVersion)||lockVersion<2||!pinned)issues.push('LOCKFILE_INVALID');
 const npm=probe('npm',['--version']);
 if(!npm.ok||!/^\d+\.\d+\.\d+/.test(npm.output))issues.push('NPM_UNAVAILABLE');
 const managerPin=typeof pkg?.packageManager==='string'?/^npm@([^+]+)(?:\+.*)?$/.exec(pkg.packageManager)?.[1]??null:null;
 if(pkg?.packageManager&&!managerPin)issues.push('PACKAGE_MANAGER_MISMATCH');
 if(managerPin&&npm.output!==managerPin)issues.push('NPM_VERSION_MISMATCH');
 let browsers=null,installed=null;
 try{
  const req=createRequire(path.join(path.resolve(root),'package.json'));
  const api=loadBrowsers?loadBrowsers():req('playwright');
  installed=loadBrowsers?api.version:req('playwright/package.json').version;
  browsers=Object.fromEntries(['chromium','firefox','webkit'].map(name=>{
   const file=api[name].executablePath();
   return [name,{present:isExecutable(file),launchVerified:false}];
  }));
 }catch{issues.push('PLAYWRIGHT_UNAVAILABLE');}
 if(pinned&&installed&&pinned!==installed)issues.push('PLAYWRIGHT_VERSION_MISMATCH');
 if(browsers)for(const [name,b] of Object.entries(browsers))if(!b.present)issues.push('BROWSER_MISSING_'+name.toUpperCase());
 const tools={};
 for(const name of ['pdfinfo','pdftotext','pdftoppm','pdffonts','pdfimages','pdfdetach']){
  const r=probe(name,['-v']),version=r.ok?/\b\d+\.\d+(?:\.\d+)?\b/.exec(r.output)?.[0]??null:null;
  tools[name]={present:r.ok,version};
  if(!r.ok)issues.push('PDF_TOOL_MISSING_'+name.toUpperCase());
  else if(!version)issues.push('PDF_TOOL_VERSION_UNKNOWN_'+name.toUpperCase());
 }
 if(new Set(Object.values(tools).map(t=>t.version).filter(Boolean)).size>1)warnings.push('POPPLER_MIXED_VERSIONS');
 const parser=probe(pdfParserPython(),[pdfParserScript,'--check']);
 const pdfParser={present:parser.ok&&/^pypdf \d+\.\d+\.\d+$/.test(parser.output),version:parser.ok?parser.output:null};
 if(!pdfParser.present)issues.push('PDF_PARSER_UNAVAILABLE');
 const font=probe('fc-match',['--format','%{family}','Noto Sans']);
 const noto=font.ok&&font.output.split(',').some(s=>s.trim()==='Noto Sans');
 if(!noto)issues.push('NOTO_SANS_UNAVAILABLE');
 return {ready:issues.length===0,wsl:/microsoft|wsl/i.test(os.release()),node:nodeVersion,
  npm:{version:npm.ok?npm.output:null,pinned:managerPin},lock:{version:lockVersion,playwright:pinned},
  playwright:{installed,browsers},pdfTools:tools,pdfParser,notoSans:noto,issues,warnings};
}
