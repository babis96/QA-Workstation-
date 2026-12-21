[CmdletBinding()]
param(
  [Parameter(Position=0)][ValidateSet('new','verify','run','preview','retest','sync')]
  [string]$Command = 'verify',
  [Parameter(Position=1)][string]$Slug,
  [Parameter(Position=2)][Alias('Url','RunId')][string]$Value,
  [ValidateRange(1,86400)][int]$TimeoutSeconds = 600,
  [switch]$Apply,
  [switch]$Cancel
)
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
if ($Cancel) { exit 130 }
$runtime = if ($env:OS -eq 'Windows_NT') { 'node.exe' } else { 'node' }
$hub = [IO.Path]::Combine($PSScriptRoot, 'scripts', 'qa-hub.mjs')
if (-not [System.IO.File]::Exists($hub)) {
  [Console]::Error.WriteLine("Incomplete installation. Missing $hub")
  [Console]::Error.WriteLine([string]::Join(", ", [IO.Directory]::GetFileSystemEntries($PSScriptRoot)))
  exit 2
}
$argvHub = @($hub,$Command,$TimeoutSeconds.ToString())
if ($Slug) { $argvHub += $Slug }
if ($Value) { $argvHub += $Value }
if ($Apply) { $argvHub += '--apply' }
try { & $runtime @argvHub } catch { [Console]::Error.WriteLine($_.Exception.Message); exit 2 }
exit $LASTEXITCODE
