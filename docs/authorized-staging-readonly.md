# Authorized staging inspection

This optional command inspects exact, approved HTTPS URLs using unauthenticated
GET requests. It records status, byte counts, response hashes and selected
security-header presence. It does not execute browser journeys, submit
transactions, verify payment providers or authorize client delivery.

The existing fixture gateway remains restricted to numeric loopback. This
separate path requires a staging intake, fresh signed DNS proof, separate
representative acceptance and a short-lived, single-use grant from an
independently enrolled staging execution approver. A domain proof alone
never authorizes execution.

## Enrollment and inputs

Follow [domain-control-verification.md](domain-control-verification.md) for
the domain verifier and representative acceptance. The private
`QBE_INTAKE_TRUST_PATH` registry must also enroll the approver with role
`staging-execution-approver`, the exact tenant and origin, and its Ed25519
public key. All three roles must have distinct identities and keys.
Enrollment and custody of keys must be handled independently by
the responsible operator. Do not copy private keys into the repository.

The request JSON contains `bundle` with `scope` (tenantId, orderId, runId),
`intake`, `revision`, and `acceptance` (representative, domainProof,
domainSourceBase64). It also contains `limits` (requests, bytes, durationMs)
and optionally `ttlMs`. The approver's private key JSON contains `signerId`
and `privateKey`. Use private, owned files outside a Git worktree. The
journal directory must already exist with mode 0700. Keep outputs private.
Initialize a separate private host stop store with
`node scripts/qbe-host-stop.mjs initialize /private/staging-stop.sqlite`
and set `QBE_STAGING_STOP_STORE` to that absolute path. Use the same command
with `stop`, `resume`, or `status` for operations. A stop fences existing
runs even if the store is resumed immediately. Keep the store outside Git.

## Approve and inspect

The approver runs the first command interactively, reviews the displayed
scope and types the requested digest. The second command consumes the grant
once and writes a private observation file. Both commands require fresh
output paths.

```sh
node scripts/qbe-staging-grant.mjs /private/request.json /private/key.json /private/grant-bundle.json
node scripts/qbe-authorized-staging.mjs /private/grant-bundle.json /private/journal /private/observations.json
```

The runner accepts only exact HTTPS URLs on the approved public hostname.
It resolves and validates public addresses, pins the connection to a
validated address while verifying TLS for the hostname, and does not follow
redirects or send credentials. A redirect blocks the run. It stops on access
denial, rate limiting, or a durable stop.
The grant caps requests at 30, total bytes at 8 MiB, each response at 1 MiB
and elapsed time at 60 seconds. Expiry and trust are checked during the run.
A durable journal prevents grant reuse, including after an interrupted run.

Exit 0 means the observations completed with successful HTTP statuses. Exit 1
means an HTTP error was observed. Exit 2 means execution needs review or was
incomplete. The resulting evidence is not a signed client report. This
command is not integrated into the dashboard or the browser runner.
