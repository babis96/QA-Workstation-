# Intake history verification

New intake decisions retain the verified Ed25519 payloads and signatures in
the private SQLite record. Domain source bytes remain outside that record.
Older decisions without retained signatures cannot be independently verified
and require review. The admission API returns only the decision summary.

The read-only command accepts a private JSON request file outside the Git
worktree. Its parent, the database and each source file must be owned and
private. Use the existing independently provisioned `QBE_INTAKE_TRUST_PATH`
registry. The request has exactly these fields.

```json
{
  "database": "/private/engagement/state.sqlite",
  "scope": {"tenantId": "tenant_a", "orderId": "order_a", "runId": "intake"},
  "sources": {"1": "/private/engagement/domain-source.bin"}
}
```

Run `node scripts/audit-intake-history.mjs /private/engagement/request.json`.
Provide the original source bytes for every accepted revision. The command
checks the draft reconstruction, signed scope, signer role and domain, source
digest, decision time window, revocation and recorded summary. It reports
counts and the current effective state without granting execution permission.

Historical verification uses the currently supplied trust registry. Rotated
or removed keys require an independently preserved and authorized historical
registry. A recorded decision time and the completeness of the local history
are not independently timestamped or tamper-evident. Preserve an external
trusted audit record when those properties are required. Real domain control
and representative identity still depend on independent enrollment.
