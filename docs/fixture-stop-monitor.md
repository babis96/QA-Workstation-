# Stopping fixture execution

The SQLite execution stop records a durable generation every time stop is set.
A worker captures the generation before claiming a reservation and checks it
before and after execution. Resuming the store permits a fresh reservation
and cannot revive a worker from an earlier generation.

HTTP requests receive an abort signal. Browser contexts registered with the
reserved runner close on cancellation, and the request guard checks the
generation before admitting each request. The preflight, discovery and visual
capture paths use the same reservation and cancellation mechanism. The monitor
polls the store every 25 milliseconds to interrupt in-flight work. An already
sent request cannot be recalled.

This applies to the guarded local fixture paths. External and production
execution require separate authorization and adapters.
