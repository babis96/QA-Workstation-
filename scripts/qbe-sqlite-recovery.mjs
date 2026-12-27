import recovery from '../lib/qbe-sqlite-recovery.cjs';
const [action,source,destination,tenantList,sha]=process.argv.slice(2);
if(!['backup','restore'].includes(action)||!source||!destination||!tenantList||
 (action==='restore'&&!sha))throw Error('Usage: qbe-sqlite-recovery.mjs backup|restore ABS_SOURCE ABS_NEW_DEST TENANTS_CSV [TRUSTED_SHA256]');
const expectedTenantIds=tenantList.split(',');
const result=action==='backup'?await recovery.backupInstance({source,destination,expectedTenantIds}):
 recovery.restoreInstance({source,destination,expectedTenantIds,expectedSha256:sha});
console.log(JSON.stringify(result,null,2));
