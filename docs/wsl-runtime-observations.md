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
runtime and recovery fields, including matching backup and restore digests,
and rejects inconsistent success claims.
It exits with code 2 for an incomplete or invalid observation.

The result checks consistency only. A pasted log cannot authenticate the
machine or prove that commands ran. Checkpoint certification remains
`NOT_PERFORMED`. Keep logs private and use separate authorized review for
machine evidence.

## Supplied observation for f25b2d1

The supplied log reports Node 24.24.0, repeated clean-shell resolution,
Chromium, Firefox and WebKit launches, and a passing SQLite recovery drill.
The consistency checker matched the Git tree and lockfile. The normalized
[observation](../config/wsl-observations/f25b2d1.json) has SHA-256 `7cfd74300fca2250059be7c351448597fbdc066722675ef4db04e6c37a479ff8`.
The supplied log's SHA-256 was `7bbc11274bc0222aadb76b64279f8bbf681e733cb98731776f17a9ed258b2ace`. The installation output is not stored.

The checker could not establish machine authenticity. The report does not
certify any checkpoint. At the time of this review, the lockfile and the
runtime, shell resolver and recovery source files checked against the
reported commit were unchanged. A later source change requires a fresh
comparison or observation.

To repeat the source comparison from the repository root, run

```bash
git diff --exit-code f25b2d1 -- package-lock.json scripts/qa-node.sh \
  scripts/qa-wsl-evidence.mjs lib/runtime-preflight.mjs \
  lib/qbe-recovery-drill.cjs lib/qbe-sqlite-recovery.cjs \
  lib/qbe-store.cjs scripts/qbe-sqlite-recovery.mjs
```

An empty diff establishes equality for these files only. It does not
authenticate the machine or certify the current full product.


## Registered operator signatures

Unsigned logs remain consistency checks only. An operator with a separately
registered Ed25519 key can request a signature from the WSL collector using
`--sign-key ABSOLUTE_PRIVATE_KEY --signer-id ID` with `--wsl`. The private key
must be outside the worktree in a private directory with mode 0600. The collector
signs only a successful WSL observation. It never certifies a checkpoint.

The verifier accepts `--trust ABSOLUTE_TRUST_FILE --expected-commit FULL_SHA`
alongside the log path. The trust file must be independently provisioned outside
the worktree in a private directory, with mode 0600. Its schema is
`qa-wsl-trust-v1` with `maxAgeMs` and a `machines` array of
`{signerId, publicKey}` entries. Public keys use Ed25519 PEM encoding.
The expected commit must come from the reviewer, and the maximum age is capped
at 30 days.

A verified signature establishes possession of a registered key and binds the
reported source and checks. It does not independently prove the hardware or
that the collector ran unmodified. The reviewer must establish key enrollment
and the machine's identity through an authorized process. Synthetic keys and
test fixtures cannot certify a user's machine.


## Supplied observation for c277d75

The [supplied observation](../config/wsl-observations/c277d75.json) was
transcribed from the operator's pasted JSON. Its UTF-8 bytes, with two-space
indentation and a final newline, reproduce the supplied SHA-256
`27a92bcbd391bb3e2c052d73c20c2cf05a9ecc4cea660fd7abea7cfb6a6d0b15`.
The lockfile fetched at the reported commit independently hashes to
`4ad86fd96d669d7aa198932e40add44b4192388500465a6d5c409b0a84bb655e`
and pins Playwright 1.66.1. The supplied backup and restore digests match.
The accompanying closeout output reported CONSISTENT_WSL_OBSERVATION,
three browser passes and local gate GO. The [product CI](https://github.com/babis96/QA-Workstation-/actions/runs/52415197693)
passed for the observed commit.

The reported checks cover clean-shell Node resolution, runtime and browser
preflight, and the synthetic recovery drill for FIX-002-01/02/03. The
observation is unsigned. The pasted bytes and matching hash do not establish
machine identity or independent operational acceptance. The checkpoints
remain PARTIAL pending registered signer verification and independent review.
No release authorization is implied.
