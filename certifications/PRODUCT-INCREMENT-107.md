# Product increment 107

The local financial tests exercise all 20 synthetic variants through HTTP HTML
and API responses. They reject 200 independent amount mutations and check
revision and session boundaries. The HTML decoder uses the fixture grammar
and does not replace the separate browser gates.

Additional local tests exercise HTTP status, schema, latency and redirect
refusal, plus durable synthetic payment replay and cancellation. The tests
are included in the mandatory scoped CI manifest. Independent CI is pending.

The remaining catalog rows, signed browser receipts, merchant staging,
human acceptance and production trust enrollment remain open.
