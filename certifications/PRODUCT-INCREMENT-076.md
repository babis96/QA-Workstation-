# Product increment 076

## Local observations

The P0 HTTP and CLI regression now creates the visual fixture directory with
mode 0700 and the image with mode 0600. A separate test checks that public
directories are rejected and a legacy file alone is never treated as a
completed visual capture.

The WSL observation collector runs two clean shell resolutions, the runtime
preflight, actual browser launches and the synthetic SQLite interruption and
restore drill. It binds its output to the source commit, tree and lockfile.
Local Linux output cannot certify WSL. The optional Node installer reuses an
existing Node 24 installation and checks a pinned archive SHA-256 before
extracting a missing installation into the user's home directory.

The scheduler diagnostic explains effective states and prerequisite blockers
without exposing lease tokens or changing task status.

## Executed locally

- Node tests for the installer, WSL observation collector, private visual
  permissions, runtime preflight and recovery drill passed 17/17.
- Python unittest discovery passed 60/60.
- The P0 HTTP and CLI regression passed.
- Backlog lint validated 318 tasks.
- The pinned trace, export inventory, legacy resolution and ECJA reuse
  audits passed against reconstructed, hash-verified Git objects.

## Remaining verification

The local environment lacked the pinned Playwright browser binaries.
The full mandatory browser gate was not executed locally. An actual WSL
installation and machine-specific recovery must still be observed.
QA-0301 through QA-0304 await independent verification. No trusted signature
was generated and no FIX checkpoint was promoted. The product register
remains 55/92 verified, 30 partial and 7 blocked.
