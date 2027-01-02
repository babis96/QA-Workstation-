import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const here=path.dirname(fileURLToPath(import.meta.url));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
// Deliberately pinned. A new visual design requires an explicitly approved new version.
const manifestSha='e71920cc0c7ad3aa85b5e5dbefb8a4a628aaeac5c3afe4c0b0922526a751cfd4';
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
