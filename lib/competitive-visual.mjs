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
