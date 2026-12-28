'use strict';

// Diagnostic only. No application data is opened and no trust is established.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { DatabaseSync } = require('node:sqlite');

const sqliteOnly = process.argv.length === 3 && process.argv[2] === '--sqlite-only';
if ((!sqliteOnly && process.argv.length !== 2) || (!sqliteOnly && process.platform !== 'win32')) {
  console.error('WINDOWS_PRIVATE_PROBE_SCOPE');
  process.exit(2);
}
const root = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'qa-private-probe-'));
const file = path.join(root, 'lock.sqlite');
let database;
try {
  let acl = null;
  if (!sqliteOnly) {
    const script = String.raw`
$ErrorActionPreference = 'Stop'
$sid = [System.Security.Principal.WindowsIdentity]::GetCurrent().User
$before = Get-Acl -LiteralPath $env:QA_WINDOWS_PROBE_DIR
function Summary($acl) {
  $rules = @($acl.GetAccessRules($true, $true, [System.Security.Principal.SecurityIdentifier]))
  $others = @($rules | Where-Object {
    $_.AccessControlType -eq [System.Security.AccessControl.AccessControlType]::Allow -and
    $_.IdentityReference.Value -ne $sid.Value
  })
  return [ordered]@{
    protected = $acl.AreAccessRulesProtected
    ownerIsCurrent = ($acl.GetOwner([System.Security.Principal.SecurityIdentifier]).Value -eq $sid.Value)
    otherAllowRules = $others.Count
  }
}
$beforeSummary = Summary $before
$changed = $false
try {
  $after = Get-Acl -LiteralPath $env:QA_WINDOWS_PROBE_DIR
  $after.SetAccessRuleProtection($true, $false)
  foreach ($rule in @($after.Access)) { $after.RemoveAccessRuleSpecific($rule) }
  $inherit = [System.Security.AccessControl.InheritanceFlags]::ContainerInherit -bor
             [System.Security.AccessControl.InheritanceFlags]::ObjectInherit
  $rule = [System.Security.AccessControl.FileSystemAccessRule]::new(
    $sid, [System.Security.AccessControl.FileSystemRights]::FullControl, $inherit,
    [System.Security.AccessControl.PropagationFlags]::None,
    [System.Security.AccessControl.AccessControlType]::Allow)
  $after.SetAccessRule($rule)
  Set-Acl -LiteralPath $env:QA_WINDOWS_PROBE_DIR -AclObject $after
  $changed = $true
} catch { $changed = $false }
$ownerChanged = $false
if ($changed) {
  try {
    $ownerAcl = Get-Acl -LiteralPath $env:QA_WINDOWS_PROBE_DIR
    $ownerAcl.SetOwner($sid)
    Set-Acl -LiteralPath $env:QA_WINDOWS_PROBE_DIR -AclObject $ownerAcl
    $ownerChanged = $true
  } catch { $ownerChanged = $false }
}
$afterSummary = Summary (Get-Acl -LiteralPath $env:QA_WINDOWS_PROBE_DIR)
[ordered]@{ before = $beforeSummary; after = $afterSummary; aclChanged = $changed; ownerChanged = $ownerChanged } |
  ConvertTo-Json -Compress -Depth 4
`;
    const result = spawnSync('pwsh', ['-NoProfile', '-NonInteractive', '-Command', script], {
      encoding: 'utf8', timeout: 30000, env: { ...process.env, QA_WINDOWS_PROBE_DIR: root },
    });
    if (result.error || result.signal || result.status !== 0) throw Error('ACL_PROBE_UNAVAILABLE');
    try { acl = JSON.parse(result.stdout.trim()); } catch { throw Error('ACL_PROBE_INVALID'); }
  }

  const fd = fs.openSync(file, 'wx', 0o600);
  fs.closeSync(fd);
  database = new DatabaseSync(file);
  database.exec('PRAGMA busy_timeout=0; BEGIN IMMEDIATE;');
  const child = String.raw`
    const { DatabaseSync } = require('node:sqlite');
    const db = new DatabaseSync(process.argv[1]);
    try { db.exec('PRAGMA busy_timeout=0; BEGIN IMMEDIATE;'); process.exit(0); }
    catch (error) { process.exit(error.code === 'ERR_SQLITE_ERROR' && error.errcode === 5 ? 5 : 2); }
  `;
  const check = () => spawnSync(process.execPath, ['-e', child, file], {
    encoding: 'utf8', timeout: 10000,
  });
  const held = check();
  database.exec('ROLLBACK;');
  database.close();
  database = null;
  const released = check();
  const output = {
    platform: process.platform,
    sqliteLockBlocked: held.status === 5 && !held.error && !held.signal,
    sqliteLockReleased: released.status === 0 && !released.error && !released.signal,
    directoryMode: fs.statSync(root).mode & 0o777,
    fileMode: fs.statSync(file).mode & 0o777,
    hasPosixUid: typeof process.getuid === 'function',
    acl,
  };
  console.log('WINDOWS_PRIVATE_PROBE ' + JSON.stringify(output));
  if (!output.sqliteLockBlocked || !output.sqliteLockReleased) process.exitCode = 1;
} catch (error) {
  console.error('WINDOWS_PRIVATE_PROBE_FAILED ' +
    (/^[A-Z_]+$/.test(error.message || '') ? error.message : 'UNEXPECTED'));
  process.exitCode = 1;
} finally {
  if (database) database.close();
  fs.rmSync(root, { recursive: true, force: true });
}
