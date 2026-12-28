// Local fixture capture only. Verify explicit privacy masks against the PNG.
import {normalizeCapturedPng} from './evidence-png.mjs';
export async function captureMaskedFixture(page){
 const mask=page.locator('input, textarea, [contenteditable=true], [data-private]');
 const elements=await mask.all();
 if(elements.length>200)throw Error('CAPTURE_MASK_LIMIT');
 const viewport=page.viewportSize();
 if(!viewport)throw Error('CAPTURE_VIEWPORT_REQUIRED');
 const points=[];
 for(const element of elements){
  const box=await element.boundingBox();
  if(!box)continue;
  const left=Math.max(0,box.x),top=Math.max(0,box.y);
  const right=Math.min(viewport.width,box.x+box.width),bottom=Math.min(viewport.height,box.y+box.height);
  if(right>left&&bottom>top)points.push([Math.floor((left+right)/2),Math.floor((top+bottom)/2)]);
 }
 // The mask covers the element box. Hide its entire painted subtree as well,
 // including text or descendants that overflow that box.
 const captured=await page.screenshot({type:'png',scale:'css',mask:[mask],maskColor:'#ff00ff',
  style:' :is(input,textarea,[contenteditable=true],[data-private]) { opacity:0 !important; transition:none !important; animation:none !important; } '});
 const bytes=normalizeCapturedPng(captured);
 const verified=await page.evaluate(async({png,points})=>{
  const image=new Image();
  image.src='data:image/png;base64,'+png;
  await image.decode();
  const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
  const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
  return points.every(([x,y])=>{const p=ctx.getImageData(x,y,1,1).data;return p[0]===255&&p[1]===0&&p[2]===255&&p[3]===255;});
 },{png:bytes.toString('base64'),points});
 if(!verified)throw Error('CAPTURE_MASK_UNVERIFIED');
 return bytes;
}
