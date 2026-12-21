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
$node = Get-Command node -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
$hub = Join-Path $PSScriptRoot 'scripts/qa-hub.mjs'
if (-not $node -or -not (Test-Path -LiteralPath $hub)) {
  [Console]::Error.WriteLine('Incomplete installation. Check Node.js and scripts/qa-hub.mjs.')
  exit 2
}
$argvHub = @($hub,$Command,$TimeoutSeconds.ToString())
if ($Slug) { $argvHub += $Slug }
if ($Value) { $argvHub += $Value }
if ($Apply) { $argvHub += '--apply' }
& $node.Source @argvHub
exit $LASTEXITCODE
