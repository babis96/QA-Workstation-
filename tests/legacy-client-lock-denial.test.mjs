import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import scheduler from '../lib/client-scheduler.cjs';
test('legacy client locks cannot create or remove files',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-legacy-lock-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'alpha.lock.json');fs.writeFileSync(file,'owned',{mode:0o600});
 assert.throws(()=>scheduler.acquireClientLock(root,'alpha'),/LEGACY_CLIENT_LOCK_DISABLED/);
 assert.throws(()=>scheduler.releaseClientLock(root,'alpha'),/LEGACY_CLIENT_LOCK_DISABLED/);
 assert.throws(()=>scheduler.acquireClientLock(path.join(root,'missing'),'beta'),/LEGACY_CLIENT_LOCK_DISABLED/);
 assert.equal(fs.readFileSync(file,'utf8'),'owned');
 assert.deepEqual(fs.readdirSync(root),['alpha.lock.json']);
 assert.equal(scheduler.scheduleClients([{id:'alpha'}],{now:'2026-01-01T00:00:00Z'}).queued.length,1);
});
