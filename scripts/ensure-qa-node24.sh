#!/usr/bin/env bash
# Install a user-local, pinned Node 24 only if the existing resolver finds none.
set -euo pipefail
umask 077
: "${HOME:?HOME is required}"
[[ "$HOME" == /* ]] || { echo 'HOME must be absolute.' >&2; exit 1; }
[[ "$(uname -s)" == Linux ]] || { echo 'Linux or WSL is required.' >&2; exit 1; }
script_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)
resolve_node() { bash "$script_dir/qa-node.sh" --resolve 2>/dev/null; }
if selected=$(resolve_node); then printf '%s\n' "$selected"; exit 0; fi

version=24.24.0
case "$(uname -m)" in
  x86_64) arch=x64; expected=e18f625c59096773a08eabc889e41a9b44a265478ca3ad36441b66f8216dde17 ;;
  aarch64|arm64) arch=arm64; expected=1d72b6c0f94bed300f455af7a57c373b1b899cf6768c51176b336a200db5de31 ;;
  *) echo 'Unsupported Linux architecture. No installation attempted.' >&2; exit 1 ;;
esac
for tool in curl sha256sum tar xz flock; do
  command -v "$tool" >/dev/null || { echo "Missing required tool: $tool" >&2; exit 1; }
done
base="$HOME/.local/opt"
mkdir -p -- "$base"
exec 9>"$base/.qa-node24-install.lock"
flock -w 120 9 || { echo 'Node installation lock timed out.' >&2; exit 1; }
if selected=$(resolve_node); then printf '%s\n' "$selected"; exit 0; fi
name="node-v$version-linux-$arch"
destination="$base/$name"
[[ ! -e "$destination" && ! -L "$destination" ]] || {
  echo 'The destination already exists. It was left unchanged.' >&2; exit 1;
}
temporary=$(mktemp -d "$base/.qa-node24-XXXXXX")
trap 'rm -rf -- "$temporary"' EXIT
archive="$temporary/$name.tar.xz"
echo "Downloading official Node.js $version for Linux $arch." >&2
curl --fail --location --silent --show-error --retry 2 --proto '=https' --proto-redir '=https' \
  --output "$archive" "https://nodejs.org/dist/v$version/$name.tar.xz"
printf '%s  %s\n' "$expected" "$archive" | sha256sum --check --status || {
  echo 'Node archive checksum mismatch. Nothing was installed.' >&2; exit 1;
}
tar -xJf "$archive" -C "$temporary"
[[ -x "$temporary/$name/bin/node" ]] || { echo 'Node executable missing.' >&2; exit 1; }
[[ "$("$temporary/$name/bin/node" --version)" == "v$version" ]] || {
  echo 'Node version mismatch. Nothing was installed.' >&2; exit 1;
}
mv -T -n -- "$temporary/$name" "$destination"
[[ ! -e "$temporary/$name" ]] || { echo 'Installation destination changed.' >&2; exit 1; }
selected=$(resolve_node) || { echo 'Installed Node could not be resolved.' >&2; exit 1; }
printf '%s\n' "$selected"
