# Control panel privacy

The local control panel reads only from the private directory selected by
`QA_PRIVATE_LEGACY_OUTPUT_ROOT`. The directory must already exist, be owned by
the current user and have mode 0700. Use a fresh directory for each run because
the output writers do not replace existing artifacts.

The API projects gate IDs, statuses and durations into a fixed vocabulary.
Raw process output, artifact names and free text are excluded. The handoff
preview and clipboard require a private JSON payload and Markdown matching
the canonical document produced by the handoff writer. Changed, linked or
unrecognized files are withheld.

Run the server with `node scripts/serve-control-panel.mjs`. Its actions require
the same loopback origin and JSON requests. The staging preset runs local
fixtures with a restricted environment. It does not authorize staging or
production access.
