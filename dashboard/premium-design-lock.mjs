import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const here=path.dirname(fileURLToPath(import.meta.url));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
// Deliberately pinned. A new visual design requires an explicitly approved new version.
const manifestSha='0b15d853f8552051070faec733cd1e1245334fb47cc5974e61d7094cf2772f86';
export function assertPremiumDesignLock(directory=here){
 const bytes=fs.readFileSync(path.join(directory,'premium-design-lock.json'));
 if(sha(bytes)!==manifestSha)throw Error('PREMIUM_DESIGN_LOCK_MANIFEST_MISMATCH');
 const lock=JSON.parse(bytes);
 if(lock.design!=='canva-v4'||lock.locked!==true)throw Error('PREMIUM_DESIGN_LOCK_INVALID');
 for(const [name,expected] of Object.entries(lock.files)){
  if(sha(fs.readFileSync(path.join(directory,name)))!==expected)throw Error('PREMIUM_DESIGN_LOCK_MISMATCH: '+name);
 }
 return true;
}
