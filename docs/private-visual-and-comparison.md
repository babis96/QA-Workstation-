# Private visual and comparison records

Visual captures and comparison ledgers require an operator-owned private
directory outside a Git worktree. Writers use a Linux kernel file lock through
the flock command. The command must be available in Linux or WSL.

A visual capture records RUNNING before accessing the fixture. The client
audit attaches a reference or comparison only after COMPLETE and after
checking scope, PNG structure, dimensions and file digests. A failed or killed
capture leaves its previous files available for inspection and suppresses
them as current evidence. Existing unsigned references remain local fixture
evidence and require independent trust provisioning for production use.

Comparison writes hold the lock across reading the prior ledger, calculating
the new state and atomically replacing the private file. A failed computation
leaves the previous ledger unchanged. Read-only comparisons do not write it.

## Signed store build provenance

Comparisons against external origins or a production environment require a
signed build attestation. Local fixture comparisons remain available. Use
`--require-build-proof --build-trust /private/operator-trust.json` to enforce
the same requirement for fixtures or staging. The trust file must be in an
operator-owned private directory and contain version 1, tenantId, maxAgeMs and
a keys array of signerId/publicKey pairs. Keys are Ed25519 public keys in PEM
SPKI form. Provision them independently of reports.

The report's buildAttestation contains record and a base64 Ed25519 signature.
Sign UTF-8 JSON with the following fields in this order

`version, purpose, tenantId, environment, baseUrl, scopeRevision, baselineDigest, buildRevision, deploymentDigest, signerId, issuedAt, expiresAt`.

The purpose is `qa-store-build-v1`, the URL is normalized with URL.href,
scopeRevision is a string, and times are Unix milliseconds. The deployment
digest is a SHA-256 digest of the independently identified deployment.
The same deployment digest under a different build label cannot close a
finding. Trust provisioning and the deployment digest's real-world origin
require separate operator verification.


## Offline deployment attestation

An authorized operator can sign an immutable deployment bundle after independently
confirming that its bytes were deployed to the stated store. The expected SHA-256
must come from that independent deployment record. A signature alone does not
establish that a bundle was deployed.

Use a private directory outside the Git worktree. The claim JSON contains exactly
`tenantId`, `environment`, canonical `baseUrl` (including its trailing slash where
applicable), `scopeRevision`, `baselineDigest`, `buildRevision`, `signerId`,
`issuedAt` and `expiresAt` (Unix milliseconds). The key is an Ed25519 PEM
private key. Input files and the output directory must be private. The output
must not already exist. The bundle limit is 64,000,000 bytes.

```sh
node scripts/attest-store-build.mjs --artifact "$BUNDLE" --claim "$CLAIM" --key "$KEY" --expected-sha256 "$DEPLOYED_SHA256" --out "$RECEIPT"
```

The receipt can be attached as `buildAttestation` to the matching report.
Supply the independently managed public-key trust file to
`compare-runs.mjs --require-build-proof --build-trust "$TRUST"`. Keep the signing
key and trust provisioning under the operator's control. The local tool does
not contact the store or certify a live deployment.

## Private revision history

Set `QA_RETEST_ROOT` to an operator-owned directory outside the Git
worktree with mode 0700. The comparison history creates private per-tenant
and per-order directories below it. A revision is immutable after creation.
Reading rejects public, linked or unexpected revision files. Reusing the
same revision with identical content is idempotent.
