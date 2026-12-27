# Signed trace summaries

The local trace summary command accepts a private Playwright ZIP, its signed
receipt and a separate private trust policy. It verifies the original bytes,
scope, case, browser, viewport, capture time and signer before parsing.

Only fixed event categories and counts are exported. DOM snapshots, URLs,
headers, console text, resource names and raw archives are never copied to the
summary. Unknown event names are counted as `other`. Malformed or oversized
archives fail before an output file is created. Existing files are preserved.

The policy must be a private, independently maintained JSON file with
`tenantId`, `expected`, `maxAgeMs` and `keys`. Each key has a `signerId` and a
public Ed25519 PEM in `publicKey`. The expected metadata includes the scope,
scope revision, case, engine, viewport and finding identity. The recorder signs
the original bytes with kind `trace` and policy `trace-counts-only-v1`.

Run `scripts/export-signed-trace-summary.mjs` with absolute `--trace`,
`--receipt`, `--trust` and `--out` paths. Set
`QA_PRIVATE_LEGACY_OUTPUT_ROOT` to the owned private output directory. The
output must be a new JSON file directly in that directory.

This path is local and opt-in. The test keys do not establish production
recorder identity or authorize raw trace delivery. Other evidence types retain
their existing review requirements.
