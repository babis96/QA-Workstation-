# Recurring exception proposals

The local command `node scripts/qbe-propose-improvements.mjs PRIVATE_ROOT TENANT_ID ORDER_ID`
rebuilds review proposals from stored onboarding exception decisions for one
tenant and order. The root must be an owned private directory outside the
repository. No network request or deployment is performed.

A category requires decisions on at least two distinct drafts. Repeated
decisions on one draft do not count as recurrence. Results contain category
names, counts and evidence digests, with notes and operator labels omitted.
Every proposal remains subject to human review. The stored operator labels
are not independently authenticated and the proposals cannot authorize work.
Corrupt or foreign records stop generation.
