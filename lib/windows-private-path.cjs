'use strict';
// Windows mode bits do not describe the DACL. Check it with the native API.
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const privatePath=require('./qbe-private-path.cjs');
const check=String.raw`
$ErrorActionPreference = 'Stop'
$stage = 'item'
try {
 $item = Get-Item -LiteralPath $env:QA_PRIVATE_PATH -Force
 if (($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint) -ne 0) { throw 'REPARSE' }
 $stage = 'identity'
 $sid = [System.Security.Principal.WindowsIdentity]::GetCurrent().User
 $stage = 'read-acl'
 $acl = Get-Acl -LiteralPath $env:QA_PRIVATE_PATH
 if ($env:QA_PRIVATE_OPERATION -eq 'protect-directory') {
  if (-not $item.PSIsContainer) { throw 'NOT_DIRECTORY' }
  $stage = 'protect-acl'
  $acl.SetAccessRuleProtection($true, $false)
  foreach ($rule in @($acl.Access)) { $acl.RemoveAccessRuleSpecific($rule) }
  $acl.SetOwner($sid)
  $inherit = [System.Security.AccessControl.InheritanceFlags]::ContainerInherit -bor [System.Security.AccessControl.InheritanceFlags]::ObjectInherit
  $rule = [System.Security.AccessControl.FileSystemAccessRule]::new($sid, [System.Security.AccessControl.FileSystemRights]::FullControl, $inherit, [System.Security.AccessControl.PropagationFlags]::None, [System.Security.AccessControl.AccessControlType]::Allow)
  $acl.SetAccessRule($rule)
  Set-Acl -LiteralPath $env:QA_PRIVATE_PATH -AclObject $acl
  $acl = Get-Acl -LiteralPath $env:QA_PRIVATE_PATH
 }
 $stage = 'kind'
 if (($env:QA_PRIVATE_KIND -eq 'directory') -ne [bool]$item.PSIsContainer) { throw 'KIND' }
 $stage = 'owner'
 $owner = $acl.GetOwner([System.Security.Principal.SecurityIdentifier]).Value
 # Administrators can be the default owner of newly created files in elevated sessions.
 if ($owner -ne $sid.Value -and $owner -ne 'S-1-5-32-544') { throw 'OWNER' }
 $stage = 'rules'
 $rules = @($acl.GetAccessRules($true, $true, [System.Security.Principal.SecurityIdentifier]))
 $allowed = @($rules | Where-Object { $_.AccessControlType -eq [System.Security.AccessControl.AccessControlType]::Allow })
 $denied = @($rules | Where-Object { $_.AccessControlType -eq [System.Security.AccessControl.AccessControlType]::Deny -and $_.IdentityReference.Value -eq $sid.Value })
 if ($allowed.Count -lt 1 -or $denied.Count -gt 0 -or
  @($allowed | Where-Object { $_.IdentityReference.Value -ne $sid.Value }).Count -gt 0) { throw 'DACL' }
 [Console]::Write('OK')
} catch { [Console]::Error.Write('QA_ACL_FAILURE_' + $stage); exit 2 }
`;
const encoded=Buffer.from(check,'utf16le').toString('base64');
function inspect(file,kind,operation='check'){
 if(process.platform!=='win32')throw Error('WINDOWS_PRIVATE_PATH_REQUIRED');
 const target=privatePath.assertPrivatePath(file);
 const systemRoot=process.env.SystemRoot;
 if(!systemRoot||!path.isAbsolute(systemRoot))throw Error('WINDOWS_PRIVATE_PATH_INVALID');
 const modern=process.env.ProgramFiles&&path.join(process.env.ProgramFiles,'PowerShell','7','pwsh.exe');
 const shell=modern&&fs.existsSync(modern)?modern:
  path.join(systemRoot,'System32','WindowsPowerShell','v1.0','powershell.exe');
 // A parent PowerShell 7 session can pass incompatible module paths to
 // Windows PowerShell. Let the selected executable resolve its own modules.
 const env={...process.env,QA_PRIVATE_PATH:target,QA_PRIVATE_KIND:kind,QA_PRIVATE_OPERATION:operation};
 for(const key of Object.keys(env))if(key.toLowerCase()==='psmodulepath')delete env[key];
 const result=spawnSync(shell,['-NoProfile','-NonInteractive','-EncodedCommand',encoded],{
  env,encoding:'utf8',timeout:15000,windowsHide:true
 });
 if(result.error||result.signal||result.status!==0||result.stdout.trim()!=='OK'){
  const stage=(result.stderr||'').match(/QA_ACL_FAILURE_(item|identity|read-acl|protect-acl|kind|owner|rules)/)?.[1];
  const reason=stage||(result.error?'spawn':/ParserError|UnexpectedToken|MissingExpression/i.test(result.stderr||'')?'syntax':
   result.signal?'terminated':Number.isInteger(result.status)?'exit-'+result.status:'unknown');
  throw Error('WINDOWS_PRIVATE_PATH_INVALID '+reason);
 }
 return target;
}
function assertWindowsPrivatePath(file,kind){
 if(!['file','directory'].includes(kind))throw Error('WINDOWS_PRIVATE_PATH_INVALID');
 return inspect(file,kind);
}
// Restrict only a directory just created by this function, before writing data.
function makePrivateTempDirectory(prefix){
 const absolute=path.join(fs.realpathSync(path.dirname(prefix)),path.basename(prefix));
 const root=fs.mkdtempSync(absolute);
 try{
  if(process.platform==='win32')inspect(root,'directory','protect-directory');
  return root;
 }catch(error){fs.rmSync(root,{recursive:true,force:true});throw error;}
}
module.exports={assertWindowsPrivatePath,makePrivateTempDirectory};
