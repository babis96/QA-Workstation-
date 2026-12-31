# Repository agent instructions

## Backlog

For first-client completion, follow the execution order in
[`design/FIRST_CLIENT_COMPLETION_MASTER_PLAN.md`](design/FIRST_CLIENT_COMPLETION_MASTER_PLAN.md)
and native group QA-0014. It does not replace original acceptance or verification.

Use the protocol in `.backlog/README.md` for all product work. The operational
source of truth is `.backlog/tasks/*.json`. Preserve original IDs and provenance.
`PRODUCT_MASTER_BACKLOG.md`, the FIX checkpoint register, traceability index
and ECJA case catalog have distinct historical or planning roles.

Before work, read the assigned task and its declared inputs. Use `next` and
`claim` with the current revision, capability and allowed actions. Work only
within scope. Renew the lease before expiry. Submit with the lease token.

For each meaningful change, update the relevant task state, evidence and
dependencies in the same change. Use `amend` for open or blocked specifications
and `reopen` for stale completed work. Preserve the reason for every change.
If no backlog requirement is affected, record the reason in the change summary.

Never mark a task done from a filename, a historical PASS, a skipped test or a
synthetic substitute for an actual pilot. Follow independent or human
verification according to the task. Do not change acceptance criteria or risk
to obtain a pass. Review phase and FIX contracts before assigning imported work. Consult the
FIX crosswalk to avoid duplicate implementation across namespaces.

Run the backlog lint and protocol tests after backlog changes. The existing
pre-commit guard checks local structure when installed. Keep main, paid
services, publication and live customer actions outside the authorized scope
unless explicitly approved.
