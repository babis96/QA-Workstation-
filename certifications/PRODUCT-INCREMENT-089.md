# Product increment 089

QA-0358 exercises ten individual source-catalog safety rows against existing
local guards. The tests cover expired scope, unauthorized origin, private
targets, 429 and 401/403 responses, production submission denial, POST denial,
structured secret redaction, tenant isolation and persistent execution stop.
The HTTP transport checks use a loopback server and assert no follow-up hits.

Local execution
- 11/11 Node tests passed with no skips.
- Each source row has a permitted or safe input, a rejected input and a
  missing-permission check. The catalog titles are checked against the source.

FIX-005-05 remains partial. These are scoped guard observations without signed
ECJA runtime receipts. Other catalog rows, browser observations, host-wide
cancellation and precise result classification remain unverified. No live
request or customer action was performed.

Source SHA-256
- `tests/qbe-ecja-safety-cases.test.mjs` `9b23da0136a3726daf1273929a6244e7ee9bed15256e53e7501946dfdf525c9d`
- `docs/ecja-local-safety-cases.md` `9a753b93d76a25d490101f7fe2d65cea2cb8226c18de1c04e2fd772f9649e31f`

[QA-0358-safety.tap](evidence/QA-0358-safety.tap) `ea048534bfaf6e6b8a80f0d62585f1e53658ff3a80cb6835380b669952d9b72c`
