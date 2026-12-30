# Independent verification handoff

The engineering register is not the signed operational backlog. The following
review tasks await independent verification

- QA-0101 through QA-0106, covering phases A–F
- QA-0201 through QA-0208, covering the FIX groups

The backlog currently reports no eligible task for a capability-3 worker.
An independent reviewer must inspect the current review artifacts and use
the protected trust policy with their own authorized signing identity.
The worker must never receive the reviewer's private key.

For each review, the reviewer can use the existing backlog protocol. Replace
the placeholders with the actual protected paths and reviewer identity.

    python3 .backlog/backlog.py --root . --trust /protected/trust.json attest QA-0206 --actor REVIEWER --private-key /protected/reviewer.pem > /protected/QA-0206-receipt.json

After inspecting the signed receipt, the authorized reviewer can finish the
task with its current revision and the receipt

    python3 .backlog/backlog.py --root . --trust /protected/trust.json finish QA-0206 --rev CURRENT_REV --actor REVIEWER --receipt /protected/QA-0206-receipt.json

The product CI gate needs independently approved PRODUCT_MANIFEST_SHA,
PRODUCT_SOURCE_SHA and PRODUCT_INTEGRATED_MANIFEST_SHA. The last manifest's
locally calculated SHA-256 is recorded in PRODUCT-INCREMENT-026.md. Review
and protect the values independently before using them. Run the pinned
Node, Playwright and three-browser environment and inspect the actual logs.

External evidence is still required for FIX-003-12 (commercial terms),
FIX-005-01/09 (authorized staging and production policy), FIX-006-08/10
(authenticated approval and recipient delivery), and FIX-008-04/05
(operator time and commercial pilot). No real payments or customer actions
were performed here. Further imported tasks must still be implemented and
verified individually after their prerequisites pass.

## Read-only final review preflight

Run the following command from the repository root to inspect all 92 checkpoint
records without a private key or interactive terminal.

```bash
python3 scripts/qa-review-batch.py --check-readiness
```

The JSON includes each checkpoint's recorded status, effective prerequisites,
mechanical checks and historical remaining-work note. The process exits with
status 1 while any checkpoint needs implementation, evidence, a prerequisite or
review preparation. An optional `--trust /protected/trust.json` lets the backlog
check existing signed results against that policy. Without the policy, a signed
prerequisite may appear stale.

This command never signs, finishes or authorizes a checkpoint. Mechanical
success still requires the designated independent or human review. Customer,
staging, payment and delivery evidence remains subject to its original
requirements. The final confirmation command remains unavailable until those
requirements and all prerequisites are satisfied.

This preflight improves the review handoff only. It changes no product
acceptance criteria, checkpoint status or release authorization.
