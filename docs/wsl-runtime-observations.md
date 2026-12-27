# WSL runtime observations

Run `bash scripts/qa-node.sh scripts/qa-wsl-evidence.mjs --wsl` from a
clean checkout on WSL. This uses the existing Node 24 installation under
`~/.local/opt`. It does not install Node, browsers or system packages.
The checkout needs its pinned npm dependencies and the three Playwright
browsers and system libraries. Existing browsers are launched against
`about:blank` only. No customer site is contacted.

The JSON output records two clean-shell resolutions, the runtime preflight,
actual browser launches and a synthetic SQLite SIGKILL and restore drill.
It binds the observation to the source commit, tree and lockfile. A missing
dependency or a non-WSL kernel produces an incomplete result and a nonzero
exit. No checkpoint is certified by this command. Preserve the output
privately for a separate authorized review.

Use `--local` for a synthetic Linux run. The resulting LOCAL_PASS is never
WSL evidence. An existing installation with the same lockfile can be supplied
with `--runtime-root /absolute/path`. A clean source checkout is still
required for WSL observations.

The read-only scheduler explanation is available with
`python3 scripts/backlog-diagnose.py --id QA-0202`. For a full list omit
`--id`. Worker capability, permissions and budget can be supplied with
`--capability`, `--actions`, `--budget-minor` and `--currency`. The output
does not include lease tokens or verifier keys.

If Node 24 is absent, `bash scripts/ensure-qa-node24.sh` can install the
official 24.24.0 Linux x64 or arm64 archive under `~/.local/opt`.
An existing supported installation is reused. The script pins the SHA-256
values from the [official release archive](https://nodejs.org/en/download/archive/v24.24.0),
checks the download before extraction, and never changes system packages
or shell profiles. An interrupted or invalid download is removed. An
existing destination is never overwritten. This optional installation
requires network access to nodejs.org and the local tools curl, xz, tar,
sha256sum and flock.

## Check a supplied observation

Run `python3 scripts/verify-wsl-observation.py /path/to/observation.log`
from a checkout containing the reported commit. Use `-` to read standard
input. The input may include installation output before the JSON report.
The checker compares the commit's tree and lockfile, validates the reported
runtime and recovery fields, and rejects inconsistent success claims.
It exits with code 2 for an incomplete or invalid observation.

The result checks consistency only. A pasted log cannot authenticate the
machine or prove that commands ran. Checkpoint certification remains
`NOT_PERFORMED`. Keep logs private and use separate authorized review for
machine evidence.
