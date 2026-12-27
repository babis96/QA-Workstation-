# Signed fixture evidence

An explicitly configured local executor can pass an Ed25519 `evidenceSigner`
with a signer ID and private key to `executeFixtureOrder` or `auditFixture`.
The key remains in the recorder process. Each captured PNG receives a signed
receipt binding its scope, revision, case, browser, viewport, finding,
capture time and byte digest.

Staging a signed audit requires an independently supplied tenant-specific
`evidenceTrust` with a map of trusted public keys and a maximum age.
Set `requireSignedEvidence` when staging to reject an unsigned audit.
Existing unsigned local fixture runs remain available for tests that do not
require durable signatures.

The package verifier runs in a separate process. Supply the expected scope
and package digest from a trusted approval or transport channel and a
private operator-owned trust file. Its JSON has version 1, tenantId and
signers mapping signer IDs to PEM public keys. The command accepts
`--package`, `--scope` as tenant/order/run, `--digest`, `--trust` and
`--max-age-ms`. The trust file and package must be outside the Git
worktree. The trust file and its directory must be private and owned by
the current user.

The signatures attest to individual captures. The externally pinned package
digest binds the rest of the package. Trust provisioning, key rotation and
real operator identity require separate deployment decisions.

Signed packages are checked again at review, publication, recovery and
retest when their signed policy is present. Pass `requireSignedEvidence`
and `evidenceTrust` at each step when the workflow must reject a downgrade
to an unsigned package.

A retest of a signed package also requires a recorder signer. The new
audit remains signed even when it contains no findings.

Non-synthetic packages cannot contain screenshot evidence or fixture
provenance fields. An authorized non-synthetic adapter must define and verify
its own scoped provenance before such evidence can be published. Removing the
synthetic marker from a fixture package does not bypass this check.

The standalone verifier requires an operator-owned private trust registry and
private parent directory. Linked, oversized, changed or publicly accessible
registries are rejected.

Browser captures are normalized before signing. Ancillary PNG metadata is
removed, chunk checksums are verified, and the retained image is structurally
validated with bounded decompression. Receipts bind the normalized bytes.
The visual mask is checked against those same bytes. This does not identify
private content that has not been marked for masking.
