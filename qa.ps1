param(
  [Parameter(Position = 0)]
  [ValidateSet('new', 'run', 'verify', 'sync')]
  [string]$Command = 'verify',

  [Parameter(Position = 1)]
  [string]$Slug,

  [Parameter(Position = 2)]
  [string]$Url
)

$ErrorActionPreference = 'Continue'
$root = $PSScriptRoot
Set-Location $root
$out = @()

function Finish([string[]]$lines) {
  $text = $lines -join "`n"
  try { $text | Set-Clipboard } catch {}
  Write-Output $text
}

switch ($Command) {
  'verify' {
    Remove-Item Env:QA_TARGET_URL -ErrorAction SilentlyContinue
    Remove-Item Env:QA_VISUAL_BASELINE_DIR -ErrorAction SilentlyContinue
    $out += "=== QA VERIFY (SELF-TEST PIPELINE) ==="
    $pipe = & node.exe (Join-Path $root "scripts\run-ops-pipeline.mjs") 2>&1 | Out-String
    $obj = $pipe | ConvertFrom-Json -ErrorAction SilentlyContinue
    if ($obj) {
      $out += "overallStatus=$($obj.overallStatus) total=$($obj.total) passed=$($obj.passed) skipped=$($obj.skipped) failed=$($obj.failed)"
      $out += ($obj.gates | ForEach-Object { "$($_.id) ($($_.name)): $($_.status) $($_.reason)" } | Out-String).TrimEnd()
    } else {
      $out += $pipe.TrimEnd()
    }
    $out += "EXIT=$LASTEXITCODE"
    Finish $out
  }

  'new' {
    if (-not $Slug -or -not $Url) {
      $out += "Usage: .\qa.ps1 new <slug> <url>"
      Finish $out
      exit 1
    }
    $engDir = Join-Path $root "engagements\$Slug"
    New-Item -ItemType Directory -Force -Path $engDir | Out-Null
    $cfgPath = Join-Path $engDir "client-config.json"
    @{
      name = $Slug
      baseUrl = $Url.TrimEnd('/')
      createdAt = (Get-Date).ToUniversalTime().ToString("o")
    } | ConvertTo-Json -Depth 5 | Set-Content -Path $cfgPath -Encoding UTF8
    $out += "=== CREATED $cfgPath ==="
    $out += (& node.exe (Join-Path $root "scripts\init-visual-baseline.mjs") $cfgPath 2>&1 | Out-String).TrimEnd()
    $out += "EXIT=$LASTEXITCODE"
    Finish $out
  }

  'run' {
    if (-not $Slug) {
      $out += "Usage: .\qa.ps1 run <slug>"
      Finish $out
      exit 1
    }
    $engDir = Join-Path $root "engagements\$Slug"
    $cfgPath = Join-Path $engDir "client-config.json"
    if (-not (Test-Path $cfgPath)) {
      $out += "MISSING: $cfgPath (run .\qa.ps1 new $Slug <url> first)"
      Finish $out
      exit 1
    }
    $cfg = Get-Content $cfgPath -Raw | ConvertFrom-Json
    $env:QA_TARGET_URL = $cfg.baseUrl
    $visDir = Join-Path $engDir "visual-baseline"
    if (Test-Path $visDir) { $env:QA_VISUAL_BASELINE_DIR = $visDir }

    $out += "=== QA RUN: $Slug ($($cfg.baseUrl)) ==="
    $out += (& node.exe (Join-Path $root "scripts\run-client-audit.mjs") $cfgPath 2>&1 | Out-String).TrimEnd()
    $out += "AUDIT_EXIT=$LASTEXITCODE"

    $pipe = & node.exe (Join-Path $root "scripts\run-ops-pipeline.mjs") 2>&1 | Out-String
    $obj = $pipe | ConvertFrom-Json -ErrorAction SilentlyContinue
    if ($obj) {
      $out += "PIPELINE: overallStatus=$($obj.overallStatus) total=$($obj.total) passed=$($obj.passed) skipped=$($obj.skipped) failed=$($obj.failed)"
      $out += ($obj.gates | ForEach-Object { "$($_.id) ($($_.name)): $($_.status) $($_.reason)" } | Out-String).TrimEnd()
    }
    $out += "PIPE_EXIT=$LASTEXITCODE"
    Finish $out
  }

  'sync' {
    $out += "=== QA SYNC ==="
    $out += (git checkout main 2>&1 | Out-String).TrimEnd()
    $out += (git pull origin main 2>&1 | Out-String).TrimEnd()
    $out += (git status --short --branch 2>&1 | Out-String).TrimEnd()
    Finish $out
  }
}
