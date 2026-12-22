'use strict';
const {DatabaseSync}=require('node:sqlite');
const {mkdirSync,statSync,chmodSync}=require('node:fs');
const {dirname}=require('node:path');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const id=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(x);
const count=x=>Number.isSafeInteger(x)&&x>=0;
function openStore(file){
 const path=assertPrivatePath(file); mkdirSync(dirname(path),{recursive:true,mode:0o700});
 const db=new DatabaseSync(path); if(process.platform!=='win32') chmodSync(path,0o600);
 db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON;');
 function tx(fn){db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}
 try{tx(()=>{const v=db.prepare('PRAGMA user_version').get().user_version;if(v>2)throw Error('unsupported_schema');if(v===0)db.exec(`CREATE TABLE records(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(tenant,ord,run)); CREATE TABLE reservations(tenant TEXT NOT NULL, token TEXT NOT NULL, requests INTEGER NOT NULL CHECK(requests>=0), bytes INTEGER NOT NULL CHECK(bytes>=0), active INTEGER NOT NULL CHECK(active IN(0,1)), PRIMARY KEY(tenant,token)); PRAGMA user_version=1;`);if(v<2)db.exec(`ALTER TABLE reservations ADD COLUMN ord TEXT; ALTER TABLE reservations ADD COLUMN run TEXT; PRAGMA user_version=2;`);});}catch(e){db.close();throw e}
 function scope(c){if(!c||![c.tenantId,c.orderId,c.runId].every(id))throw Error('invalid_scope');return [c.tenantId,c.orderId,c.runId]}
 return {put(c,payload){const key=scope(c);const json=JSON.stringify(payload);if(typeof json!=='string'||Buffer.byteLength(json)>1048576)throw Error('invalid_payload');db.prepare('INSERT INTO records VALUES(?,?,?,?) ON CONFLICT(tenant,ord,run) DO UPDATE SET payload=excluded.payload').run(...key,json)},get(c){const row=db.prepare('SELECT payload FROM records WHERE tenant=? AND ord=? AND run=?').get(...scope(c));return row?JSON.parse(row.payload):null},reserve(c,token,req,limits){const [tenant,ord,run]=scope(c);if(!id(token)||!req||!limits||![req.requests,req.bytes,req.costCents,limits.requests,limits.bytes,limits.active].every(count)||req.costCents!==0||req.freeVerified!==true) return false;return tx(()=>{if(db.prepare('SELECT 1 FROM reservations WHERE tenant=? AND token=?').get(tenant,token))return false;const s=db.prepare('SELECT coalesce(sum(requests),0) AS requests,coalesce(sum(bytes),0) AS bytes,coalesce(sum(active),0) AS active FROM reservations').get();if(s.active>=limits.active||req.requests>limits.requests-s.requests||req.bytes>limits.bytes-s.bytes)return false;db.prepare('INSERT INTO reservations(tenant,token,requests,bytes,active,ord,run) VALUES(?,?,?,?,1,?,?)').run(tenant,token,req.requests,req.bytes,ord,run);return true})},release(c,token){const [tenant,ord,run]=scope(c);if(!id(token))throw Error('invalid_token');return db.prepare('UPDATE reservations SET active=0 WHERE tenant=? AND token=? AND ord=? AND run=? AND active=1').run(tenant,token,ord,run).changes===1},close(){db.close()}};
}
module.exports={openStore};
