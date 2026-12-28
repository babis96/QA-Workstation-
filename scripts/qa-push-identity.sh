#!/usr/bin/env bash
# Resolve the direct parent while verifying that the push starts on the same
# first-parent history. A push may contain more than one commit.
set -euo pipefail
commit=${1:-}
before=${2:-}
if [[ ! $commit =~ ^[a-f0-9]{40}$ || ! $before =~ ^[a-f0-9]{40}$ || $commit == "$before" ]]; then
  echo 'PUSH_IDENTITY_INVALID' >&2
  exit 1
fi
actual=$(git rev-parse --verify HEAD)
if [[ $actual != "$commit" ]]; then
  echo 'PUSH_HEAD_MISMATCH' >&2
  exit 1
fi
read -r -a lineage <<< "$(git rev-list --parents -n 1 "$commit")"
if [[ ${#lineage[@]} != 2 || ${lineage[0]} != "$commit" ]]; then
  echo 'PUSH_HEAD_REQUIRES_ONE_PARENT' >&2
  exit 1
fi
# Read the entire stream so pipefail cannot mistake a closed pipe for failure.
if ! git rev-list --first-parent "$commit" | grep -Fx -- "$before" >/dev/null; then
  echo 'PUSH_BEFORE_NOT_ON_FIRST_PARENT_HISTORY' >&2
  exit 1
fi
printf '%s\n' "${lineage[1]}"
