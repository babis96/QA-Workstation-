# Product increment 044

The previous [CI 52009610482](https://github.com/babis96/QA-Workstation-/actions/runs/52009610482)
passed for commit `fa590f4b006268fc89c361c1d97d67424f860fbc`.
The independent local audit covered 42 suites, 126 named Node tests, 31 Python
tests, 200 planning mappings, 121 catalog rows and 92 checkpoints. Its receipt
SHA-256 was `eab202c1c109941d820d25e755fa2e21e3c435c0083ec8722a2ff35c3664dd9b`.

This increment adds an operator-controlled restart for a stopped or failed
local fixture run. It requires a distinct run ID, a matching tenant, order,
target, cases and viewport list, a separately approved new scope and a private
policy. The old grant is revoked. Cookie decisions, journey transitions and
non-GET grants are rejected. The new run starts from the beginning.

The live view exposes restart only when a configured replacement is available.
The child validates approval and policy independently and the persistent
progress claim prevents duplicate starts. The browser regression exercises
stop, restart, cross-origin rejection and repeated requests. The new full CI
run is required for this increment.

FIX-007-29 remains partial. In-place recovery of interrupted work, uncertain
actions and the full customer operator application remain unverified. The
register remains at 47/92 locally verified decisions.
