import {createHash} from 'node:crypto';
const hash=b=>createHash('sha256').update(b).digest('hex');
export const devices=Object.freeze({desktop:Object.freeze({width:1280,height:800}),mobile:Object.freeze({width:390,height:844})});
export async function captureVisual(page,{device,masks=[],approvedMasks=[]}){
 if(!Object.hasOwn(devices,device)||!Array.isArray(masks)||!Array.isArray(approvedMasks)||masks.length>10||new Set(masks).size!==masks.length)throw Error('INVALID_VISUAL_SCOPE');
 const viewport=page.viewportSize();if(viewport?.width!==devices[device].width||viewport?.height!==devices[device].height)throw Error('VISUAL_DEVICE_MISMATCH');
 const locators=[];
 for(const selector of masks){if(typeof selector!=='string'||!/^#[a-zA-Z][\w-]{0,63}$/.test(selector)||!approvedMasks.includes(selector))throw Error('UNAPPROVED_VISUAL_MASK');const locator=page.locator(selector);if(await locator.count()!==1)throw Error('AMBIGUOUS_VISUAL_MASK');const box=await locator.boundingBox();if(!box||box.width*box.height>viewport.width*viewport.height*.1)throw Error('VISUAL_MASK_TOO_LARGE');locators.push(locator);}
 const png=await page.screenshot({animations:'disabled',scale:'css',mask:locators});
 return {png,sha256:hash(png),device,masks:[...masks].sort(),url:page.url()};
}
export function compareVisual(capture,baseline){
 if(!baseline)return {status:'baseline-required',baselineAccepted:false};
 if(baseline.approved!==true||baseline.device!==capture.device||baseline.url!==capture.url||JSON.stringify(baseline.masks)!==JSON.stringify(capture.masks)||!/^\w{64}$/.test(baseline.sha256))throw Error('VISUAL_BASELINE_SCOPE_MISMATCH');
 return {status:baseline.sha256===capture.sha256?'unchanged':'changed',baselineAccepted:false,comparison:'exact-png-hash'};
}

export async function compareVisualPixels(decoderPage,capture,baseline){
 const scope=compareVisual(capture,baseline);
 if(scope.status==='baseline-required')return scope;
 if(!Buffer.isBuffer(baseline.png)||hash(baseline.png)!==baseline.sha256||hash(capture.png)!==capture.sha256)throw Error('VISUAL_IMAGE_INTEGRITY');
 if(!Number.isFinite(baseline.tolerance)||baseline.tolerance<0||baseline.tolerance>0.02)throw Error('INVALID_VISUAL_TOLERANCE');
 const result=await decoderPage.evaluate(async({a,b})=>{
  async function decode(data){const image=await createImageBitmap(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'image/png'}));if(image.width*image.height>2000000)throw Error('VISUAL_IMAGE_TOO_LARGE');const canvas=new OffscreenCanvas(image.width,image.height);const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);const result={width:image.width,height:image.height,data:ctx.getImageData(0,0,image.width,image.height).data};image.close();return result;}
  const x=await decode(a),y=await decode(b);if(x.width!==y.width||x.height!==y.height)throw Error('VISUAL_DIMENSION_MISMATCH');
  let changed=0;for(let i=0;i<x.data.length;i+=4){if(x.data[i]!==y.data[i]||x.data[i+1]!==y.data[i+1]||x.data[i+2]!==y.data[i+2]||x.data[i+3]!==y.data[i+3])changed++;}
  return {changedPixels:changed,totalPixels:x.width*x.height,ratio:changed/(x.width*x.height)};
 },{a:capture.png.toString('base64'),b:baseline.png.toString('base64')});
 return {...result,status:result.ratio>baseline.tolerance?'changed':'unchanged',baselineAccepted:false,comparison:'exact-rgba-pixels',tolerance:baseline.tolerance};
}
