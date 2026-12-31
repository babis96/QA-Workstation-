'use strict';
const fs=require('node:fs');
const {validateOrigin}=require('./aster-arena.cjs');
let cached;
function originScope(){
  if(!process.env.ASTER_NATIVE_ORIGIN)return null;
  const origin=validateOrigin(process.env.ASTER_NATIVE_ORIGIN);
  const file=process.env.ASTER_ARENA_STORAGE_STATE;
  if(cached?.origin===origin&&cached.file===file)return cached;
  const cookies=file?JSON.parse(fs.readFileSync(file,'utf8')).cookies||[]:[];
  cached={origin,file,cookies};return cached;
}
function scopedHeaders(value){
  const scope=originScope();if(!scope)return {};
  const u=new URL(value);
  if(u.origin!==scope.origin||u.username||u.password)throw Error('HTTP probe outside approved origin');
  const now=Date.now()/1000;
  const cookies=scope.cookies.filter(c=>{
    const rawDomain=String(c.domain||'');
    const domain=(rawDomain.startsWith('.')?rawDomain.slice(1):rawDomain).toLowerCase();
    const host=u.hostname.toLowerCase(),path=c.path||'/';
    const domainMatch=host===domain||(rawDomain.startsWith('.')&&host.endsWith('.'+domain));
    const pathMatch=u.pathname===path||u.pathname.startsWith(path.endsWith('/')?path:path+'/');
    return domainMatch&&pathMatch&&(!c.secure||u.protocol==='https:')&&
      (c.expires===undefined||c.expires===-1||c.expires>now)&&
      /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/.test(c.name)&&
      typeof c.value==='string'&&!Array.from(c.value).some(ch=>[10,13,59].includes(ch.charCodeAt(0)));
  });
  return cookies.length?{cookie:cookies.map(c=>c.name+'='+c.value).join('; ')}:{};
}
function allowedDestination(value){
  const scope=originScope();return !scope||new URL(value).origin===scope.origin;
}
module.exports={scopedHeaders,allowedDestination};
