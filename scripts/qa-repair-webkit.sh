#!/usr/bin/env bash
# Explicitly opt in before installing operating-system packages.
set -euo pipefail
umask 077

usage() {
  printf '%s\n' 'Usage: bash scripts/qa-repair-webkit.sh --check|--install-system-deps' >&2
}
[[ $# == 1 && ( $1 == --check || $1 == --install-system-deps ) ]] || { usage; exit 2; }
[[ "$(uname -s)" == Linux ]] || { echo 'LINUX_REQUIRED' >&2; exit 2; }
kernel=$(uname -r)
[[ $kernel =~ [Mm]icrosoft|[Ww][Ss][Ll] ]] || { echo 'WSL_REQUIRED' >&2; exit 2; }
command -v apt-get >/dev/null || { echo 'APT_REQUIRED' >&2; exit 2; }
script_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)
root=$(cd -- "$script_dir/.." && pwd -P)
node=$(bash "$script_dir/qa-node.sh" --resolve)
cli="$root/node_modules/playwright/cli.js"
[[ -f "$cli" && -f "$root/package-lock.json" ]] || {
  echo 'PINNED_PLAYWRIGHT_REQUIRED' >&2; exit 2;
}
export PATH="${node%/node}:${PATH:-/usr/bin:/bin}"
cd -- "$root"
"$node" --input-type=commonjs -e '
 const fs=require("node:fs");
 const lock=JSON.parse(fs.readFileSync("package-lock.json","utf8"));
 const installed=require("./node_modules/playwright/package.json").version;
 if(process.versions.node.split(".")[0]!=="24" ||
    !installed || installed!==lock.packages?.["node_modules/playwright"]?.version) {
   console.error("PINNED_PLAYWRIGHT_OR_NODE_MISMATCH"); process.exit(2);
 }
'
if [[ $1 == --check ]]; then
  # The Playwright dry run only reports missing apt packages.
  exec "$node" "$cli" install-deps webkit --dry-run
fi

echo 'Installing WebKit system dependencies with the pinned Playwright CLI. Privilege approval may be requested.'
"$node" "$cli" install-deps webkit
# Preserve other browser installations in the shared Playwright cache.
"$node" "$cli" install webkit --no-remove
"$node" --input-type=module -e '
 import {webkit} from "playwright";
 const browser=await webkit.launch({headless:true,timeout:15000});
 try { const page=await browser.newPage(); await page.goto("about:blank",{timeout:5000}); }
 finally { await browser.close(); }
 console.log("WEBKIT_LAUNCH_PASS");
'
"$node" scripts/qa-wsl-evidence.mjs --wsl
