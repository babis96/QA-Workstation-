import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export function privateCacheDirectory(value){
 const dir=privatePath.assertPrivatePath(value);
 const st=fs.lstatSync(dir);
 if(!st.isDirectory()||(process.platform!=='win32'&&
  ((st.mode&0o077)!==0||(typeof process.getuid==='function'&&st.uid!==process.getuid()))))
  throw Error('RUNTIME_CACHE_NOT_PRIVATE');
 return dir;
}
function fileHash(file){
 const h=createHash('sha256'),fd=fs.openSync(file,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
 const buf=Buffer.allocUnsafe(1024*1024);
 try{
  const before=fs.fstatSync(fd);
  if(!before.isFile()||before.nlink!==1)throw Error('RUNTIME_CACHE_FILE_INVALID');
  let n;while((n=fs.readSync(fd,buf,0,buf.length,null))>0)h.update(buf.subarray(0,n));
  const after=fs.fstatSync(fd);
  if(before.size!==after.size||before.mtimeMs!==after.mtimeMs||before.ctimeMs!==after.ctimeMs)
   throw Error('RUNTIME_CACHE_CHANGED');
  return h.digest('hex');
 }finally{fs.closeSync(fd);}
}
// The manifest binds paths, executable bits, link targets and file contents.
export function cacheInventory(root){
 root=privateCacheDirectory(root);
 const entries=[];
 function visit(dir){
  for(const name of fs.readdirSync(dir).sort()){
   const file=path.join(dir,name),rel=path.relative(root,file).split(path.sep).join('/');
   if(rel==='manifest.json')continue;
   const st=fs.lstatSync(file);
   if(st.isDirectory()){entries.push([rel,'directory']);visit(file);}
   else if(st.isSymbolicLink()){
    const target=fs.readlinkSync(file);
    if(path.isAbsolute(target))throw Error('RUNTIME_CACHE_LINK_INVALID');
    let resolved;try{resolved=fs.realpathSync(file);}catch{throw Error('RUNTIME_CACHE_LINK_INVALID');}
    if(resolved!==root&&!resolved.startsWith(root+path.sep))throw Error('RUNTIME_CACHE_LINK_INVALID');
    entries.push([rel,'link',target]);
   }else if(st.isFile())entries.push([rel,'file',st.mode&0o111,fileHash(file)]);
   else throw Error('RUNTIME_CACHE_FILE_INVALID');
  }
 }
 visit(root);
 return entries;
}
export function createCacheManifest(root){
 const entries=cacheInventory(root);
 return {schema:'qa-runtime-cache-v1',platform:process.platform,arch:process.arch,
  node:process.versions.node,entries,inventorySha256:sha(JSON.stringify(entries))};
}
export function verifyCacheManifest(root,expectedSha256){
 root=privateCacheDirectory(root);
 if(!/^[a-f0-9]{64}$/.test(expectedSha256||''))throw Error('RUNTIME_MANIFEST_ANCHOR_REQUIRED');
 const manifestFile=path.join(root,'manifest.json'),st=fs.lstatSync(manifestFile);
 if(!st.isFile()||st.nlink!==1||(process.platform!=='win32'&&(st.mode&0o077)!==0))throw Error('RUNTIME_MANIFEST_INVALID');
 const bytes=fs.readFileSync(manifestFile);
 if(sha(bytes)!==expectedSha256)throw Error('RUNTIME_MANIFEST_HASH_MISMATCH');
 const manifest=JSON.parse(bytes);
 if(manifest.schema!=='qa-runtime-cache-v1'||manifest.platform!==process.platform||
  manifest.arch!==process.arch||manifest.node!==process.versions.node||
  !Array.isArray(manifest.entries)||sha(JSON.stringify(manifest.entries))!==manifest.inventorySha256||
  JSON.stringify(cacheInventory(root))!==JSON.stringify(manifest.entries))
  throw Error('RUNTIME_CACHE_MISMATCH');
 return {status:'INTEGRITY_VERIFIED',files:manifest.entries.length};
}
export {sha};
