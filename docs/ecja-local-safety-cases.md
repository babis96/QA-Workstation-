# Local ECJA safety observations

The tests in tests/qbe-ecja-safety-cases.test.mjs exercise source rows
ECJA-T112 through ECJA-T121 against existing permission, transport, privacy,
tenant and scheduler guards. Each test includes a permitted or safe input, a
rejected input and a separate missing-permission check. The HTTP tests use a
loopback server and a browser-route adapter for the real transport guard.

These are local guard observations. They do not create signed ECJA execution
receipts or certify all 121 source rows. The 429 and 401/403 tests cover one
transport context, and the cancellation test covers the persistent execution
stop. Host-wide cancellation, result classification and real browser execution
remain separate acceptance work.
