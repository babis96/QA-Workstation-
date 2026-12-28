#!/usr/bin/env bash
# Run local closeout diagnostics on an actual WSL machine. Never sign or publish.
set -euo pipefail
umask 077

if [[ $# != 2 || ! $1 =~ ^[a-f0-9]{40}$ || $2 != /* ]]; then
  echo 'Usage: bash scripts/qa-closeout-wsl.sh EXPECTED_COMMIT PRIVATE_OUTPUT_DIRECTORY' >&2
  exit 2
fi
expected=$1
output=$2
root=$(git rev-parse --show-toplevel)
cd -- "$root"
[[ $(git rev-parse HEAD) == "$expected" ]] || { echo 'COMMIT_MISMATCH' >&2; exit 2; }
python3 - "$root" "$output" <<'PY'
import os, stat, sys
from pathlib import Path
root, output = map(Path, sys.argv[1:])
try:
    info = output.lstat()
    safe = (output.is_absolute() and output.resolve() == output and
            not output.is_relative_to(root.resolve()) and stat.S_ISDIR(info.st_mode) and
            info.st_uid == os.getuid() and not info.st_mode & 0o077 and not any(output.iterdir()))
except OSError:
    safe = False
if not safe:
    sys.exit('OUTPUT_DIRECTORY_MUST_BE_NEW_PRIVATE_AND_OUTSIDE_WORKTREE')
PY
kernel=$(uname -r)
[[ ${kernel,,} == *microsoft* || ${kernel,,} == *wsl* ]] || { echo 'ACTUAL_WSL_REQUIRED' >&2; exit 2; }
[[ -z $(git status --porcelain --untracked-files=normal) ]] || { echo 'CLEAN_WORKTREE_REQUIRED' >&2; exit 2; }
unset NODE_TEST_CONTEXT NODE_OPTIONS
export PYTHONDONTWRITEBYTECODE=1
node_path=$(bash scripts/ensure-qa-node24.sh)
export PATH="${node_path%/node}:$PATH"
echo 'Installing pinned npm dependencies and public Playwright browser binaries.'
npm ci --ignore-scripts --no-audit --no-fund

failures=0
run_check() {
  local name=$1
  shift
  echo "RUN $name"
  if "$@"; then
    echo "OK $name"
  else
    local code=$?
    echo "FAILED $name exit=$code" >&2
    failures=$((failures + 1))
  fi
}
run_check browser-install ./node_modules/.bin/playwright install chromium firefox webkit
echo 'Collecting unsigned WSL observations.'
if bash scripts/qa-node.sh scripts/qa-wsl-evidence.mjs --wsl > "$output/wsl-observation.json"; then
  echo 'WSL observation collected.'
else
  echo 'WSL observation incomplete. See the observation file.' >&2
  failures=$((failures + 1))
fi
run_check observation-consistency python3 scripts/verify-wsl-observation.py "$output/wsl-observation.json"
run_check backlog python3 .backlog/backlog.py --root . lint
run_check checkpoints python3 scripts/build-product-checkpoints.py --check
run_check scoped-proof python3 scripts/audit_scoped_ci_proofs.py --require-commit
run_check archived-ci python3 -m lib.ci_receipt_archive
run_check fix-audit python3 scripts/audit_fix_completion.py --check
run_check trace node scripts/audit-implementation-trace.mjs --check
run_check python-regression python3 -m unittest discover -s tests/python -p 'test_*.py'
run_check scoped-regression python3 scripts/verify_scoped_gates.py
run_check retest-lifecycle node scripts/check-retests.mjs
run_check adapter-private-files node --test tests/qbe-adapter-private-files.test.cjs

# These hashes are calculated locally for diagnostics only. They are not
# independently approved integration pins or a release authorization.
node scripts/product-gate-inputs.mjs > "$output/local-inputs.json"
manifest=$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["manifestSha"])' "$output/local-inputs.json")
source=$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["sourceSha"])' "$output/local-inputs.json")
run_check local-mandatory-regression node scripts/verify-product-gates.mjs "$manifest" "$source" "$output/local-mandatory-gates"
run_check clean-worktree bash -c 'test -z "$(git status --porcelain --untracked-files=normal)"'
echo 'Independent signatures, merchant authorization and commercial evidence remain separate.'
if (( failures )); then
  echo "Local diagnostics incomplete. Failed checks $failures." >&2
  exit 2
fi
echo 'Local diagnostics completed. No checkpoint or release was certified.'
