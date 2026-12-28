#!/usr/bin/env bash
# Resolve a persistent Node 24 installation without modifying shell profiles.
set -euo pipefail
shopt -s nullglob
: "${HOME:?HOME is required}"
selected=''
best_minor=-1
best_patch=-1
for candidate in "$HOME"/.local/opt/*/bin/node "$HOME"/.local/opt/bin/node; do
  [[ -f "$candidate" && -x "$candidate" ]] || continue
  version=$("$candidate" --version 2>/dev/null) || continue
  [[ "$version" =~ ^v24\.([0-9]{1,4})\.([0-9]{1,4})$ ]] || continue
  minor=$((10#${BASH_REMATCH[1]}))
  patch=$((10#${BASH_REMATCH[2]}))
  if (( minor > best_minor || (minor == best_minor && patch > best_patch) )); then
    selected=$candidate
    best_minor=$minor
    best_patch=$patch
  fi
done
if [[ -z "$selected" ]]; then
  printf '%s\n' 'Node 24 was not found under ~/.local/opt. No installation was attempted.' >&2
  exit 1
fi
if [[ "${1:-}" == '--resolve' ]]; then
  printf '%s\n' "$selected"
  exit 0
fi
if (( $# == 0 )); then
  printf '%s\n' 'Usage: bash scripts/qa-node.sh --resolve | NODE_ARGUMENTS...' >&2
  exit 2
fi
export PATH="${selected%/node}:${PATH:-/usr/bin:/bin}"
exec "$selected" "$@"
