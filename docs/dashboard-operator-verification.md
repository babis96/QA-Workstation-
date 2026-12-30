# Operator dashboard verification

Source baseline: `96f2236642a508564efabf81e9c79fa6f8b4abf2`.

Local Linux verification on Node.js 24.24.0 and Python 3.12:

- `npm run check:dashboard` executed 36 tests with 36 passing, 0 failing and
  0 skipped. Coverage includes real HTTP requests, private storage boundaries,
  UI event handling through a DOM harness, lifecycle outcomes, cancellation,
  timeout, concurrent admission and process-crash lock retention.
- `python3 .backlog/backlog.py lint` validated 426 tasks.
- `python3 -m unittest discover -s tests/python -p test_backlog_protocol.py`
  executed 10 tests successfully. The pinned historical Git objects used by the
  checkpoint test were reconstructed from GitHub metadata and verified against
  their original SHA-1 object IDs before the test.

The Chromium interaction test was attempted and could not start because this
environment has no Chromium executable. The Playwright browser download returned
HTTP 403 / connection reset. Run `npm run check:dashboard:browser` on a machine
with the locked Playwright dependencies and a compatible Chromium installation.
The DOM harness does not certify browser rendering or native form behavior.

These observations are local test evidence. Independent verification of
QA-0009-01 and real customer authorization remain pending.

## Isolated preview

The preview launcher was exercised over HTTP with a temporary private directory.
The dashboard suite now executes 37 tests, all passing with none skipped.
The preview test checks the synthetic report, storage isolation and execution
denial. The backlog protocol suite still passes all 10 tests. The Chromium
rendering test remains pending for the environment limitation noted above.
