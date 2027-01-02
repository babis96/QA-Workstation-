# First-client engineering preparation

The engineering decision and original certification are separate. The original
QA-0502–0519 records and their acceptance criteria remain unchanged. Their
independent reviews, owner decisions and real-customer evidence remain required
for the original certification and for any live operation.

## Run the local checks

From a clean checkout with the pinned Node, Playwright browsers and system
dependencies installed, run

```sh
python3 scripts/verify-first-client-engineering.py --output /absolute/private/new-observation.json
python3 scripts/first-client-readiness.py --engineering-only \
  --engineering-report /absolute/private/new-observation.json
```

The runner uses the test files listed per package in
`config/first-client-engineering-scope.json`. It also runs the mandatory product
gates and checks the named supplemental witnesses for originally unmatched
rows. The Windows-only check uses the recorded native Windows observation
only while the relevant JavaScript sources remain unchanged. It does not
claim to have observed the operator's Windows machine. Browser overrides and
diagnostic runs cannot produce a prepared decision. The observation is bound
to the source fingerprint and scope. Changes invalidate it. Raw test output
stays outside Git.

A sanitized observation can be placed at
`config/first-client-engineering-observation.json` for the default read-only
assessment. The report itself is excluded from the fingerprint. Treat this
unsigned observation as local engineering evidence only.

## Interpret the gates

- G0 reports preparation of the scoped local engineering checks. Missing,
  skipped, failed or stale checks keep it at NO_GO. It does not certify every
  original requirement or a real customer.
- G1 remains EXTERNAL_PENDING until the original native reviews, protected
  owner evidence and export review are complete. READY_TO_ACCEPT requires
  those separate conditions.
- G2 and G3 remain NOT_VERIFIED until their protected, real-world evidence
  and original approvals exist. No live action is authorized by this command.
- `--original-certification` prints the original gate assessment unchanged.
  `--engineering-only` changes the exit code for G0 only. Its success cannot
  be used as permission to contact customers, publish or charge.

The supplemental witnesses cover local behavior and review structure. They
do not establish the external parts of the original contracts. Review the
original per-ID acceptance before any independent certification.
