# Local ECJA mutation checks

The financial fixture checks its 20 synthetic variants through real loopback
HTTP HTML and API responses. The HTML reader accepts only the fixture's closed
markup grammar and feeds the same financial UI decoder used by browser tests.
Separate Playwright gates cover actual browser rendering.

For each variant, five amount fields are changed independently in both
responses. The verifier must reject all 200 mutations. Revision and session
mismatches are also checked for every variant. Additional local tests exercise
HTTP status, schema, latency, redirect refusal and durable synthetic payment
replay and cancellation.

These tests do not establish merchant authorization, signed browser evidence,
or completion of all 121 catalog rows.
