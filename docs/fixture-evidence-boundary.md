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


## Registered reviewer trust files

Intake, billing, adapter, finding, delivery and ECJA reviews load their trust
registries from operator-provisioned paths. Set the applicable
`QBE_INTAKE_TRUST_PATH`, `QBE_FIXTURE_BILLING_TRUST_PATH`,
`QA_ADAPTER_REVIEW_TRUST_PATH`, `QA_FINDING_REVIEW_TRUST_PATH`,
`QA_DELIVERY_REVIEW_TRUST_PATH` or `ECJA_REVIEW_TRUST_PATH` to an absolute
file outside the Git worktree. The file and its immediate directory must be
owned by the current user and deny access to group and other users. Symbolic
links, hard-linked files and oversized registries are rejected.

Provision the public keys and tenant roles independently of the signed
requests. A private registry protects against accidental exposure and writes
by other accounts. It does not establish a reviewer's identity without
independent enrollment. No review key is supplied by the request itself.

Adapter promotion also requires a private benchmark file. The bounded private
reader rejects public permissions, hard links and changes during the read.
The registry database must reside in an owned private directory and be a
private regular file. Review requires one matching reviewer and a canonical
Ed25519 signature. These checks do not establish that the benchmark was
independently performed.
