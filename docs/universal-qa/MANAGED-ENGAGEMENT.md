# Managed engagement records

The local workspace can record a scoped quote and the reference to an actual
customer authorization. It never sends a quote, collects payment or grants
permission to access a target. The owner records the customer's real approval
after checking it. Execution still requires a separate authorized target grant.

## Workflow

1. Save a prospect and link approved, unexpired local proof runs. Record fresh
   public research for the capabilities being proposed.
2. Open the engagement section. Generate a draft template, enter the selected
   capability IDs, the price in euro cents and the two Unix times in
   milliseconds. A zero price or empty scope is rejected.
3. The owner records issuance. Share the quote through the agreed channel.
   The workspace does not contact the customer.
4. After receiving approval, the owner records its reference, the exact HTTPS
   origin, approval and expiry times and the quote digest. The digest binds the
   prospect revision, capability list, price, dates and proof references.
5. Close or cancel the record as appropriate. Closed and cancelled records can
   be deleted. Offboarding also removes engagement records.

A change to the prospect or an expired or revoked proof prevents issuance
and authorization. Create a new draft after reviewing the changed scope. A
recorded reference is an operator assertion and does not authenticate the
customer. An authorized target must still have its own scoped grant.

## API

- POST /v1/engagements creates a draft for an owner or operator.
- GET /v1/engagements/{id} returns the record and current proof status.
- POST /v1/engagements/{id}/{action} accepts revision and input.
  Actions are issue, authorize, close, cancel and delete. Only the owner may
  change state. For authorize, input contains quoteDigest, reference,
  targetOrigin, approvedAt and expiresAt. Other actions take an empty object.

Records are private to the tenant and project. The local audit records state
changes and quote digests. Follow the agreed retention policy and delete closed
records when appropriate. Keep the underlying customer authorization in its
approved private system.
