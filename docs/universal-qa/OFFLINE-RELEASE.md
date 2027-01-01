# Offline release

The archive contains the local workspace, its allowlisted runtime dependencies,
operator commands, synthetic fixtures and the local research sample. It contains
no workspace database, signing key, tokens, customer data or browser binaries.

## Build and verify

Use Python 3 and Node.js 24. Choose a new output file in a private directory.

~~~sh
python3 scripts/uqa-package.py --output /private/QA-Workstation-2.0.zip
python3 scripts/uqa-package.py --verify /private/QA-Workstation-2.0.zip
~~~

The verifier checks every file, the allowlist and the runtime fingerprint.
The archive is deterministic for the same source bytes. Its hashes detect
corruption and changes. Authenticity requires a trusted channel or an
independently verified signature. Keep the verification receipt privately.

## Install

Verify the archive before extracting it into a new directory. From that
directory run the core synthetic rehearsal without network access.

~~~sh
node scripts/uqa-rehearse.mjs --mode core
~~~

For the full rehearsal, provision Node.js 24, Playwright 1.66.1, axe-core
4.14.1 and a compatible Chromium. The archive omits third-party binaries.
With an already populated npm cache, dependencies can be installed offline.

~~~sh
npm install --offline --ignore-scripts --no-audit --no-fund
node scripts/uqa-rehearse.mjs --mode full
~~~

Alternatively set PLAYWRIGHT_MODULE to the installed Playwright module,
CHROMIUM_BIN to the Chromium executable and AXE_CORE_PATH to axe.min.js.
Use a trusted, locally provisioned browser. Full checks fail closed if any
required browser or PDF dependency is unavailable. No automatic download
or paid service is part of the rehearsal.

## Operate

Follow docs/universal-qa/WORKSPACE.md in the source repository for role and
authorization guidance. Initialize the state in a private directory outside
Git. Keep the signing key and issued tokens private. The workspace listens
on loopback. A native check requires an authorized local device or driver
session and its own private configuration.

This toolkit proves only the synthetic checks it actually runs. Real target
authorization, data handling, delivery terms and independent certification
require separate evidence. See LOCAL-READINESS.md.

For managed quote records and authorization references, see
docs/universal-qa/MANAGED-ENGAGEMENT.md. The workspace records decisions
locally and does not send offers or collect payments.
