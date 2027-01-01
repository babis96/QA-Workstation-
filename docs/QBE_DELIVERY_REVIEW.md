# Delivery review authentication

Delivery decisions require a reviewer signature and an independently signed
OIDC ID token. The token binds a random challenge to the tenant, order, run,
package digest, scope digest, preview digest, language, decision and reviewer.
The signed decision also records the time of review. Publication and recovery
recheck the decision, current reviewer role and identity mapping. A changed
package or preview needs a new review. Revoking the identity or removing the
reviewer key invalidates the stored decision.

## Operator provisioning

Keep the trust policy and reviewer private key outside the repository. Use a
directory accessible only to its owner and files readable only by that owner.
The trust file named by `QA_DELIVERY_REVIEW_TRUST_PATH` contains

- `reviewers` with `id`, `tenantId`, `role` set to `delivery-reviewer`, and the
  reviewer's Ed25519 `publicKey` in PEM format.
- `identityProviders` with the exact `issuer`, public client ID in `audience`,
  HTTPS `authorizationEndpoint` and `tokenEndpoint` on the issuer origin,
  a registered `redirectPort`, approved human `humanAcr` values, and `keys`
  containing each trusted Ed25519 `kid` and PEM `publicKey`.
- `reviewerIdentities` with `issuer`, `subject`, `tenantId`, `reviewerId`,
  `role` set to `delivery-reviewer`, and `enabled` set to true.

Enroll identities, roles and issuer keys independently of submitted reviews.
Use different keys for the issuer and reviewer. Configure the provider to
require human authentication for the approved authentication context and to
return minimal ID token claims. The policy does not fetch keys from a token
header. Rotate pinned keys through the protected policy. The ID token is stored
inside the private review record, so protect the database and backups as
sensitive data. Access tokens are not stored.

Register the exact loopback redirect URI
`http://127.0.0.1:PORT/callback` for the public client. The provider must
support authorization code flow, S256 PKCE, Ed25519 ID tokens, `nonce`,
`auth_time`, and the configured authentication context. See
[OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)
and [RFC 7636](https://www.rfc-editor.org/rfc/rfc7636.html).

## Review

Set `QBE_LOCAL_POLICY` to an owner-protected JSON file with the exact
`scope`, existing private `storePath`, `evidenceTrustPath` and
`evidenceMaxAgeMs`. The evidence trust file uses the separate
`version: 1`, `tenantId` and `signers` schema, with Ed25519 public keys.
The command requires an independently signed version 2 package. Set
`QA_DELIVERY_REVIEW_TRUST_PATH` to the independently provisioned trust
file. The reviewer inspects the preview and runs

```sh
node scripts/qbe-review-auth.mjs /absolute/private/pending approve en reviewer_a /absolute/private/reviewer.pem
```

Use `reject` or `el` when appropriate. The command displays the preview
location and hashes, asks for the decision, and prints a sign-in URL. Open the
URL and complete the identity provider's sign-in. The command records the
scoped decision in the private store. It does not publish the package.

For a separate private publication, add `pending`, `destination` and
`scopeDigest` to the protected local policy. The two directories must share
an owner-only parent. After review, explicitly supply the package digest

```sh
node scripts/qbe-attested-delivery.mjs publish PACKAGE_SHA256
```

Use `recover PACKAGE_SHA256` to resume or inspect a recorded publication
intent. Both commands recheck the signed package and current reviewer trust.
They only operate on private local fixture directories.

Local tests use an isolated mock identity provider and generated keys. Real
enrollment and an independent human decision remain necessary for a real
delivery.

## Finding review preview

The local fixture service exposes `prepareFixtureFindingReview` and
`renderFixtureFindingReview` for an already authorized, in-memory audit.
Pass the independently provisioned evidence trust and any signed finding
assessments. The preview is read-only and contains private screenshots.
Keep it in an owner-only workspace. Use the offset and limit options to
paginate large audits.

The desk identifies each finding, its captured evidence and the digest needed
for an authenticated review. Only signed approvals enter the top priorities.
Rejected and unreproduced findings remain separate. The action plan lists an
owner role, correction and acceptance condition. Effort remains unestimated
until an operator supplies a real estimate.

Use `createAuthenticatedFindingAssessment` with the exact scope, revision,
finding ID and evidence digest from the desk. A distinct enrolled QA reviewer
must complete the identity flow. Supply the resulting proof to staging in the
same audit session. The service revalidates the capture, scope and signature
and rejects a reviewer key shared with the evidence producer. A changed
capture or scope needs a new review. The preview never publishes a package.
