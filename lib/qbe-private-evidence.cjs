'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
async function capturePrivateScreenshot(page,destination){
 const target=assertPrivatePath(destination);
 if(path.extname(target)!=='.png')throw Error('QBE_SCREENSHOT_FORMAT');
 if(fs.existsSync(target))throw Error('QBE_SCREENSHOT_EXISTS');
 const bytes=await page.screenshot({type:'png'});
 if(!Buffer.isBuffer(bytes)||bytes.length<8||!bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))throw Error('QBE_INVALID_SCREENSHOT');
 assertPrivatePath(target);
 fs.writeFileSync(target,bytes,{flag:'wx',mode:0o600});
 return target;
}
module.exports={capturePrivateScreenshot};
