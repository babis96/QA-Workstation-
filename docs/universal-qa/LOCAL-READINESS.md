# Local readiness without a customer pilot

The rehearsal launches the actual workspace server and workers against isolated
loopback fixtures. It exercises web, forms, quality, REST, CRUD, helpdesk,
booking conflicts, CMS, LMS, subscriptions, GraphQL, events and supplied AI
outputs. It also checks role separation, tenant isolation, redaction, private
delivery, exports, revocation, retest comparison, audit and cleanup.

The negative REST assertion and missing AI reference are expected to return
FAIL and INCONCLUSIVE respectively. A rehearsal passes only when every result
matches its declared expectation. Core mode omits browser, PDF and accessibility
checks. Full mode includes them. Browser execution requires local dependencies.

## Produce and assess evidence

Use an existing private directory outside Git with mode 0700. Output files
are created exclusively with mode 0600. Protect receipts from modification.

~~~sh
node scripts/uqa-rehearse.mjs --mode full --output "$PRIVATE/rehearsal.json"
node scripts/uqa-readiness.mjs --scope full --receipt "$PRIVATE/rehearsal.json"
python3 scripts/uqa-package.py --output "$PRIVATE/release.zip"
python3 scripts/uqa-package.py --verify "$PRIVATE/release.zip"
~~~

Save the last command's JSON to a private file with mode 0600. Then assess
the toolkit with the matching package receipt.

~~~sh
node scripts/uqa-readiness.mjs --scope toolkit --receipt "$PRIVATE/rehearsal.json" \
  --package "$PRIVATE/package-verification.json"
~~~

A full receipt can satisfy core scope. Toolkit scope additionally requires a
verified archive with the same runtime fingerprint. A source change invalidates
the receipt. Receipt files are local assertions and can be altered by their
owner. An independent verifier must inspect or rerun them before relying on
them as certification.

## Boundaries

A READY result establishes local artifact readiness for the stated scope.
It does not establish a real client's permission, commercial terms, production
safety, native device coverage or the original pilot certification. Synthetic
reviewer identities exercise authorization rules and do not represent separate
people. The original completion backlog remains unchanged.

For a new prospect, use the workspace's segment catalog and scoped proof
assessment. A local demo can support a proposed offer. Agree the actual scope,
authorized systems, data handling and delivery with the client before any
external execution. Native checks need their own authorized device evidence.

## Scoped offer drafts

In the market workspace, save a prospect and generate a private offer draft
using its ID. The draft lists only capabilities backed by current approved
local proof, outstanding gaps, discovery questions, deliverables and the
authorization required before execution. Pricing and delivery dates remain
subject to agreement. Generating a draft sends nothing and creates no order.
Revoked or expired proof is excluded when a draft is regenerated.
