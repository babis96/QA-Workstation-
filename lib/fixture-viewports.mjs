export const DEFAULT_VIEWPORT=Object.freeze({width:1280,height:720});
export const STANDARD_VIEWPORTS=Object.freeze([
 {width:360,height:800},{width:390,height:844},{width:768,height:1024},{width:1440,height:900}
].map(Object.freeze));
export const viewportKey=v=>v.width+'x'+v.height;
export function fixtureViewports(value=[DEFAULT_VIEWPORT]){
 if(!Array.isArray(value)||!value.length||value.length>5||
  value.some(v=>!v||Object.keys(v).sort().join(',')!=='height,width'||
   !Number.isSafeInteger(v.width)||!Number.isSafeInteger(v.height)||
   v.width<320||v.width>2560||v.height<480||v.height>1600)||
  new Set(value.map(viewportKey)).size!==value.length)throw Error('FIXTURE_VIEWPORTS_INVALID');
 return value.map(({width,height})=>({width,height}));
}
export function fixtureProfile(engine,viewport,viewports){
 return viewports.length===1&&viewportKey(viewport)===viewportKey(DEFAULT_VIEWPORT)?engine:engine+'@'+viewportKey(viewport);
}
export function fixtureIdentity(engine,viewport,viewports,id){
 return fixtureProfile(engine,viewport,viewports)+':'+id;
}
