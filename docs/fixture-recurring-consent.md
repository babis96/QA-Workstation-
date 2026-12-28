# Local recurring fixture consent

A recurring fixture schedule requires a signed subscription decision for the
tenant, order, exact fixture configuration, first due time and fixed zero-cost
terms. The terms specify a 30-day interval and cancellation before a run.
The signer must be independently enrolled as a
`fixture-recurring-representative` in the private registry selected by
`QBE_RECURRING_TRUST_PATH`. The policy points to the separate private signed
file through `recurringConsentPath`. Both files and their parent directories
must be owned and private.

With `QBE_LOCAL_POLICY` set to the private policy path,
`node scripts/qbe-schedule-recurring.mjs create` verifies consent before
creating the local schedule. The scheduler and execution command verify it
again. Each due occurrence gets a distinct deterministic run ID, and the
store permits only one claim for that occurrence. A fresh signed decision can
renew an expired consent while preserving the original first due time. The executor checks consent
again before starting each shard. Expired or changed consent blocks further
shards. Cancellation is available through
`node scripts/qbe-schedule-recurring.mjs cancel` before a claim. A cancellation
during an active claim requires the existing execution stop and operator
review.

These commands only support loopback fixtures. They do not authorize a real
subscription, payment, notification or customer action. Production consent,
billing and identity enrollment remain outside this fixture workflow.
