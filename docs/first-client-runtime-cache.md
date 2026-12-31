# Private runtime cache

The Linux cache uses Node 24 and the repository's exact npm lockfile. It
installs into a new private directory, probes the three pinned Playwright
browsers and runs the synthetic SQLite interruption and restore drill before
publishing a cache directory. A failed probe removes the staging directory.
The cache is never a certificate for a particular WSL machine.

Create a private cache parent outside the Git worktree with mode 0700. Use
`node scripts/qa-runtime-cache.mjs prepare --root /absolute/private/cache --name runtime1 --browser-source /absolute/browser-cache`
to reuse an existing Playwright browser cache and an already populated npm
cache. Use `--download` in place of `--browser-source` to explicitly permit
the free npm and Playwright downloads. System libraries, fonts and Poppler
must already be available. The tool does not install system packages.

Retain the returned manifest SHA-256 separately under the operator's control.
Run `node scripts/qa-runtime-cache.mjs verify --root /absolute/private/cache --name runtime1 --manifest-sha256 HASH`.
Verification checks every recorded file, link and executable bit, the exact
Node version and the current lockfile before repeating the local probe.
The hash establishes integrity relative to the retained value. Independent
review of the initial download and machine remains necessary.

Run `node scripts/check-runtime-offline-reinstall.mjs` to verify two fresh
offline npm installations against the existing npm cache. The temporary
directories are removed. A missing npm cache entry fails without network use.

## Current observation

The two offline installations produced identical dependency trees.
The synthetic SQLite interruption and restore drill passed, including
cross-tenant isolation and matching backup/restore hashes. The local browser
probe failed because the three pinned browser binaries were unavailable.
The alternative Chromium used for separate V4 tests is not a substitute.
See `qa-0502-local-probe.json` and `qa-0502-offline-reinstall.json`.
