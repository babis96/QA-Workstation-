# First-client operator gates

Run the read-only assessment from a clean checkout of the implementation branch.

```sh
python3 scripts/first-client-readiness.py
```

Exit 2 means acceptance is blocked. An independently enrolled verifier can supply
the native protected backlog policy with `--trust /absolute/private/trust.json`.
Keep the policy and all customer evidence outside Git. A successful assessment
does not authorize any network, publication, billing or delivery action.

## Decision sequence

- G0 reports engineering preparation from native task states and candidate
  integrity. A candidate is not an independent verification.
- G1 requires effective native completion of QA-0501 through QA-0520,
  including the trusted human approval. Confirm the specific offer, terms,
  tax and invoicing, privacy and retention, contact, private runtime and
  publication permission with the responsible owner and adviser.
- G2 requires the real, separately authorized QA-0521 pilot and its human
  verification. Collect the agreed scope and recipient, verify domain and
  representative authority, run only the approved private staging scope,
  review the V4 report, record private receipt and the matching developer
  reproduction and clean retest. Record uncovered scope with the owner.
- G3 also requires QA-0522 and the original requirement and checkpoint gates.
  Record real paid orders and active operator time before making a commercial
  performance claim.

## Start and stop

Prepare the scoped draft through the private onboarding workflow. SLA time
starts only after complete scope and authorization are accepted. Keep capacity
to one pilot. Missing or expired authorization, unknown rules, unapproved
recipients, changed evidence and failed cleanup stop the affected work.
Preserve private evidence and use the existing durable host stop for active
runners. Reopening requires a new scope review. Use
`node scripts/qbe-host-stop.mjs stop /absolute/private/stop.sqlite` with the
configured private store. The staging inspection uses the separate
`QBE_STAGING_STOP_STORE` described in the staging guide.

The approved V4 visual lock remains unchanged. Do not send an offer, charge,
publish or run against a merchant without explicit separate authorization.
