# Product increment 069

## Scope

The local client audit, visual baseline and hygiene commands require a
reservation policy bound to the target origin. The shared runner checks
the policy digest throughout execution. TLS inspection uses the same
stop signal and request budget as HTTP requests.

The private screenshot helper accepts explicitly scoped local pages,
masks marked fields, and writes a new PNG and signed Ed25519 receipt to an
owned private directory. Verification requires an independently supplied
trusted public key, expected scope, maximum age and matching bytes.

The export inventory recognizes delegated private writers and tracks
65 candidates. The implementation trace includes the new test and source
files. Historical SQLite migration tests now use the exported schema
version after the stop-generation migration.

## Required verification

The product workflow runs the new client stop and policy mutation tests,
real loopback TLS and interrupted handshake tests, Chromium screenshot
mask and receipt tests, and the two P0 command checks. It also reruns the
mandatory gate suite and independently verifies its receipt and Git
history. The checkpoint remains conditional on all workflow jobs passing.

## Remaining boundaries

The signed helper has local test coverage. Other exporters and production
key provisioning remain open. Marking private content is the recorder's
responsibility. External merchants, production operator identity and the
seven blocked decisions require separate evidence.
