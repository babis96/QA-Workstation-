# Signed client report review

A staged client report remains in its private pending directory. Publication
requires a signed review of the exact localized HTML preview and package, the
tenant, order, run and scope digest. A legacy approval record cannot authorize
publication. PDF privacy and the package layout are checked before the durable
publication intent and rename. Recovery checks the signed review and the
existing intent again.

An independently authorized reviewer issues the signed proof using the existing
delivery-review identity and trust policy. Keep the trust registry, policy,
proof and report outside the Git worktree with private permissions. The review
command does not generate keys or signatures.

```bash
QBE_LOCAL_POLICY=/absolute/private/policy.json \
QA_DELIVERY_REVIEW_TRUST_PATH=/absolute/private/review-trust.json \
node scripts/review-client-report.mjs /absolute/private/report.pending /absolute/private/proof.json
```

The existing client-report publication command can then use
`QBE_PUBLISH_APPROVED=1` with the same policy and trust registry. This flag
requests publication and grants no approval. If the review is rejected, stale,
missing, scoped to another package or the privacy check fails, the report stays
unpublished. Preserve the private database and pending report for recovery.
