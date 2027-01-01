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
  The current export inventory must also have no unresolved path reviews.
  A scoped review binding is a proposed review and does not replace the
  independent QA-0505 verification.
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

## Synthetic rehearsal

On a clean Linux or WSL checkout with the pinned runtime installed, select an
existing private directory outside the repository. Run
`node scripts/first-client-rehearsal.mjs --directory /absolute/private/directory`.
The directory must be empty and owned by the operator with mode 0700. The
launcher runs the pinned intake and authorization suites followed by the
complete mandatory product gates, including the synthetic order workflow.
It records local, private, source-bound checkpoints. After an interruption,
use the same directory with `--resume`. A changed checkout or altered
checkpoint is rejected. Failed attempts may leave private diagnostic files
in that directory. Preserve or dispose of them under the retention policy.

The launcher never contacts a customer or authorizes release. A
`LAB_REHEARSAL_PASSED` result is a synthetic local observation. Use the
separate read-only gate assessment and independent verification for G0–G3.
The checkpoint key is local recovery material and is not an independent
certification key. Linux file locking is required for resumable execution.

## Local hub resource limits

The hub runs its local verification and audit subprocesses on Linux or WSL
with a 1,800-second CPU limit per process, a 24 GiB address-space limit per
process, the requested wall deadline, and a sampled 2 GiB process-group
resident-memory limit. Observed CPU is also accumulated across the group.
The resident-memory and aggregate CPU checks are sampled every 100 ms and can
miss short-lived processes or peaks. Kernel limits apply per process.
Unsupported hosts fail closed for these jobs. Exit 125 indicates an unavailable
or exceeded limit, 124 a deadline, and 130 cancellation. Provider credentials
are removed from the subprocess environment. No paid calls are configured.

## Synthetic financial coverage

Run `node scripts/ecja-local-financial.mjs` to exercise the fixed financial
contracts in Chromium, Firefox and WebKit. It accepts optional comma-separated
`--ids` and `--engines` selectors for diagnosis. A subset of browsers cannot
complete the matrix and exits with code 2. Observations bind the synthetic
fixture, variant, browser and viewport. They are never merchant approval or
independent certification. The command accepts no target URL or credentials.

## Synthetic checkout and case coverage

Run `node scripts/ecja-local-checkout.mjs` for the fixed owned-cart cases.
The runner allows only the exact planned synthetic line changes, blocks
submission, and verifies cleanup before reporting an observation. It uses
an isolated temporary database. No merchant URL is accepted.

Run `node scripts/ecja-local-coverage.mjs --plan` to enumerate the 121
catalog cases. Without `--plan` the command runs the locally implemented
checkout and financial contracts and reports explicit blockers for the rest.
The default catalog run exits 2 while any case or browser is unverified.
Use `--ids` and `--engines` for a narrower diagnostic. The result remains
synthetic and cannot authorize a merchant run.

## Unit economics

The existing private work-time report can be combined with a validated offer
draft and explicit cost assumptions using `node scripts/first-client-economics.mjs`.
Provide JSON on standard input with `offer`, `workReport` and `assumptions`.
The assumptions contain currency, net revenue, hourly operator cost, variable
cost, fixed cost and planned orders. Monetary amounts use integer minor units.
Incomplete time records block the estimate. The result is a scenario estimate
and never verifies payment, tax treatment or commercial performance.

## Permission-based drafts and recurring fixtures

The local growth ledger accepts only signed policy reviews and scoped consent
proofs from separately enrolled keys in the private file configured by
`QBE_GROWTH_TRUST_PATH`. Record the original evidence digest from the reviewer
or consent verifier. Keep the underlying source evidence privately under the
applicable retention policy. The ledger does not verify legal sufficiency or
send messages. A withdrawal suppresses the subject across all channels and
cannot be reversed by a new grant. Drafts require current policy and consent
and contain no recipient address or tracking mechanism.

Fixture recurring runs check signed consent and the durable stop and payment
state throughout execution. Cancellation or suspension interrupts the current
child and records an interruption instead of a successful run. These controls
apply to local fixtures. Real subscriptions, payments and outreach require
separate authorized workflows.

## Owned benchmark and archive review

Run `node scripts/ecja-blind-benchmark.mjs chromium` to score 100
single-field mutations and 100 clean synthetic controls against the separately
held fixture labels. The observer receives only opaque case IDs and expected
values. The result reports UI and API counts separately. This lab measurement
does not certify a merchant or independently validate the labels.

The offline archive reviewer in `lib/qbe-archive-review.cjs` accepts a
source-review signature, exact dataset digest and terms evidence. Provision
`QBE_ARCHIVE_TRUST_PATH` outside the repository with the trusted
archive-source-reviewer key for the tenant. It returns archive hints only,
discards raw HTML, and never contacts a domain. Root redirects merge only
when a permanent redirect and its destination are observed in the same
snapshot. Unknown platforms, languages and store status remain unverified.
The 1,000-domain synthetic test uses 100 labelled examples. Independent
manual labelling and source and legal review remain required.

The declarative adapter SDK stages read-only selector manifests through the
existing registry. `qualifyOwnedAdapter` measures 100 owned DOM samples,
including 20 ambiguous samples. The resulting report can be hashed with
`adapterEvidenceDigest` for a separately signed registry review. The SDK
cannot activate a candidate. New platforms require separate implementation
and qualification. Recurring execution, growth drafts and healing remain
subject to their existing scoped consent, stop and independent review gates.

## Private evidence for the acceptance gates

The native backlog approval is required for QA-0520, QA-0521 and QA-0522.
The readiness command also checks a signed, private evidence manifest for the
same clean Git commit. Without both, the relevant gate remains closed.

```bash
python3 scripts/first-client-readiness.py \
  --trust /absolute/private/trust.json \
  --external-evidence /absolute/private/manifest.json
```

The trust file uses the existing backlog policy format. The authorized human
reviewer must be enrolled as `human` with an Ed25519 public key in the same
protected directory. The private key stays with that reviewer. The manifest,
trust file and evidence must be outside the worktree, owned by the operator,
with directory mode 0700 and file mode 0600. This implementation requires
POSIX ownership and permissions.

The manifest has `version` 1, `sourceCommit`, `policySha256`,
`engagementSha256` (null before a pilot), and a `receipts` object with
optional G1, G2 and G3 entries. Each entry contains `payload` and a hex
Ed25519 `signature`. The payload has these fields in any JSON order

- `version` 1, `project` QA, `gate`, `sourceCommit`, `policySha256`
- `scopeSha256` equal to the policy digest for G1 and G3, or engagement
  digest for G2
- `verifier`, Unix-second `at` and `expiresAt`, and `facts`

Sign the UTF-8 bytes from the native backlog `canonical(payload)` function.
The reviewer must inspect the underlying evidence and independently authorize
the claim before signing. Keep each referenced artifact in
`evidence/<sha256>.bin` beside the manifest. The verifier checks the actual
bytes. Hashes alone cannot establish consent, payment or legal sufficiency.

G1 requires owner approval, zero open safety issues and evidence for terms,
tax and invoicing, business contact, privacy and retention, publication
policy, private runtime, reviewer enrollment and safety review. G2 requires
actual authority, private staging, agreed scope, recipient, quote, delivery,
receipt, finding, reproduction, retest, coverage acknowledgement and time
records. The delivery and receipt must bind the same report. The finding,
reproduction and clean retest must bind the same finding. G3 requires at
least ten distinct paid orders, private time records for each operator stage
and separate machine time. It checks the original median, 90th percentile,
review-time and independently assessed accuracy targets. The signed facts
also reference acquisition, conversion, delivery, refunds, retention, cost,
incidents, accuracy review and owner release. The exact required field names
are defined in `lib/first_client_external_evidence.py`.

This command only reports the evidence state. It cannot certify a task,
contact a customer, charge a card, publish a report or authorize a live action.

## Read-only staging credentials

The staging gateway accepts an optional `secret:` reference bound into the
signed intake and grant. Only bearer credentials for the exact tenant, order,
run and HTTPS origin can be used. The gateway rechecks the private encrypted
store before and after each request. Revocation, expiry, a changed credential
or an unreadable store stops the run. Redirects and non-GET actions remain
blocked. Browser login and production access remain unsupported.

On the private operator host, create a protected key with
`node scripts/staging-secret-store.mjs keygen --out /absolute/private/key`.
Provision the encrypted store using
`node scripts/staging-secret-store.mjs seal --key /absolute/private/key --out /absolute/private/store.json`.
Supply the credential entries as JSON on standard input through a secure
operator channel. Do not put secret values in command arguments, shell history,
Git, reports or logs. Store the key separately from the ciphertext. Set
`QBE_STAGING_SECRET_KEY_PATH` and `QBE_STAGING_SECRET_STORE_PATH` to the
protected files. Each entry contains `scope`, `origin`, `reference`,
`permission` set to `staging-readonly-v1`, `kind` set to `bearer`, `value`,
`notBefore`, `expiresAt` and `revoked`. Times are Unix milliseconds.
Provision a new encrypted store and switch the configured path to revoke or
rotate credentials. The command refuses to overwrite an existing file.
