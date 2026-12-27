# Local fixture execution and screenshot evidence

The client audit, visual baseline and hygiene commands require an operator-owned
`QBE_LOCAL_POLICY` file. Its `targetOrigin` must equal the canonical origin of
the loopback URL, without a trailing slash. The policy also supplies a
tenant, order and run scope, a private SQLite store path, a free verified
request budget and concurrency limits. A missing or mismatched origin blocks
the command before network access. The policy file is hashed at admission
and checked again during execution and before returning.

A policy is created and reviewed by the operator. Example values below
describe the shape only. Use an owned private directory and the actual
loopback port of the authorized fixture.

```json
{
  "targetOrigin": "http://127.0.0.1:8080",
  "scope": {"tenantId": "fixture_a", "orderId": "order_a", "runId": "run_a"},
  "storePath": "/private/fixture-a/state.sqlite",
  "request": {"requests": 30, "bytes": 5000000, "costCents": 0, "freeVerified": true},
  "limits": {"requests": 1000, "bytes": 100000000, "active": 1}
}
```

TLS inspection uses the same scoped reservation and stop signal. Untrusted
certificates produce a warning. A stopped execution cannot resume its old
request after a subsequent resume.

The private screenshot helper captures only a loopback page and masks
explicitly marked private fields. It writes a new PNG and an Ed25519 signed
receipt to an owned private directory without overwriting existing files.
Verification requires a separately supplied trusted public key, expected
scope and maximum age. The trusted recorder must provision keys and
correctly mark private content. Unmarked text and external pages are outside
this helper's coverage. Other exporters still need individual integration
and verification.
