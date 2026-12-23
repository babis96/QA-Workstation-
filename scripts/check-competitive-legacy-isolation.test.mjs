import test from 'node:test';
import assert from 'node:assert/strict';
import portal from '../lib/client-portal.cjs';
import secrets from '../lib/client-secrets.cjs';
import mail from '../lib/mail-guard.cjs';
import prod from '../lib/prod-guard.cjs';
test('portal rejects foreign and expired sessions and filters artifacts',()=>{
 const s={sessionClientId:'a',targetClientId:'a',now:100,expiresAt:101,artifacts:[{clientId:'a',approved:true},{clientId:'b',approved:true},{clientId:'a',approved:false}]};
 assert.equal(portal.authorizePortalAccess(s).artifacts.length,1);
 assert.equal(portal.authorizePortalAccess({...s,targetClientId:'b'}).allowed,false);
 assert.equal(portal.authorizePortalAccess({...s,expiresAt:100}).allowed,false);
});
test('secret lookup isolates tenant and excludes value from audit',()=>{
 const auditLog=[],store={a:{token:{value:'fixture-secret',expiresAt:101}}},s={clientId:'a',secretName:'token',store,now:100,auditLog};
 assert.equal(secrets.resolveClientSecret(s).ok,true);
 assert.equal(secrets.resolveClientSecret({...s,clientId:'b'}).ok,false);
 assert.equal(secrets.resolveClientSecret({...s,now:101}).code,'SECRET_EXPIRED');
 assert.ok(!JSON.stringify(auditLog).includes('fixture-secret'));
});
test('transaction email missing delayed incorrect total and broken links',()=>{
 assert.equal(mail.evaluateTransactionalEmail().status,'missing');
 assert.equal(mail.evaluateTransactionalEmail({received:true,delaySeconds:61}).status,'delayed');
 assert.equal(mail.evaluateTransactionalEmail({received:true,expectedTotal:10,actualTotal:10}).ok,true);
 assert.equal(mail.evaluateTransactionalEmail({received:true,expectedTotal:10,actualTotal:11,links:[{url:'https://example.invalid',status:404}]}).issues.length,2);
});
test('production guard denies writes checkout and exhausted quota',()=>{
 const s={userAgent:'QA-Workstation-Monitor/fixture'};
 assert.equal(prod.evaluateProdRequest(s).allowed,true);
 for(const x of [{method:'POST'},{path:'/checkout'},{requestCountInWindow:60},{userAgent:'unknown'}])assert.equal(prod.evaluateProdRequest({...s,...x}).allowed,false);
});
