# Signed private artifacts

The local signed artifact path supports PDF reports, status logs and bounded
clipboard values. Each receipt binds the exact bytes, tenant, order, run,
scope revision, case, browser, viewport, finding, policy and issue time to an
Ed25519 signer. The verifier obtains its expected identity and public keys
from a separately maintained private trust policy.

PDF output is inspected for private text, metadata and active content before
exclusive publication as `report.pdf`. Logs accept only the fixed dashboard
status vocabulary and may be published as `audit-log.txt`. Clipboard values
are returned only after verification and projection of the permitted status
or retest command. Raw logs and temporary files cannot be exported through
this path. Existing outputs are preserved.

The CLI accepts absolute `--input`, `--receipt`, `--trust` and `--out`
paths. Set `QA_PRIVATE_LEGACY_OUTPUT_ROOT` to the owned private output
directory. The trust file contains `tenantId`, `expected`, `maxAgeMs` and
`keys` with `signerId` and Ed25519 `publicKey` values.

This opt-in path uses test keys in automated checks. Production key
enrollment and approval for external recipients remain separate requirements.
