# Product increment 126

A real loopback test exposed that fixture HTTP requests continued after an
HTTP 429 response. The reserved HTTP runner now serializes requests and stops
further requests in that reservation after 401, 403 or 429. Its local
[regression output](../evidence/QA-0387-local.tap) covers all three responses
and confirms queued requests do not reach the server.

The shared runner is included in previous checkpoint proofs. Those proofs
are temporarily pending fresh independent CI on the changed source. The
checkpoint register records 55 verified, 30 partial and 7 blocked until the
retests and independent review are complete. This local stop is scoped to the
reservation and does not establish host-wide cancellation across processes.
