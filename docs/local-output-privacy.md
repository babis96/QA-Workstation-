# Local output and manual QA

The manual QA dashboard accepts JSON writes from its loopback origin. It checks
the host and origin, bounds the request body and validates the client slug.
Known secret and personal-data patterns are rejected before history is saved.
The privacy checks cannot identify every possible private value. Review free-text
notes before sharing them.

Each client has a separate history file. A private SQLite coordination file
serializes concurrent writers and releases its lock when a process terminates.
History is written to a private temporary file and renamed atomically.
A later write removes abandoned temporary files with the application's reserved
names. If a process stops after the rename, inspect the history before retrying.

Set QA_ENG_DIR to a local private directory for engagement data. The intake
command validates the slug and URLs and writes the configuration with private
permissions. The dashboard uses the same directory.

The legacy handoff commands check their output before writing. The live demo
audit requires QA_ALLOW_LIVE_DEMO=1 and a JSON array of exact HTTPS origins in
QA_DEMO_APPROVED_ORIGINS. Obtain authorization for every target first. The
script refuses redirects and limits response bodies. No live demo is needed
for the offline verification tests.
