# Product increment 086

QA-0355 adds explicit recovery for a stalled local fixture run.
The authenticated local interface submits a fingerprint of the observed snapshot.
The store rechecks it in a transaction, revokes the old grant and retains prior events.
A stale timestamp alone cannot establish that the worker has stopped.
A separate approved read-only run is required for restart.

Local synthetic execution
- Three non-browser recovery tests passed, including a real SIGKILL, a stale-snapshot
  race, scope isolation, grant revocation and UI confirmation logic.
- The browser recovery test is included in the QA Business Engine suite. Local
  Chromium is unavailable, so browser verification requires CI.

FIX-007-29 remains partial. In-place continuation, uncertain actions and the full
customer operator application remain unverified. An in-flight request cannot be
recalled. The local bearer token does not establish human identity.

Earlier local progress coverage is recorded in [increment 074](PRODUCT-INCREMENT-074.md).

Source SHA-256
- `lib/qbe-live-progress.cjs` `1ef46d35a3c78ca23f1fdc66538ebf0486d4ed49f454287da226bd90ef2b54ad`
- `lib/fixture-live-server.mjs` `3a7afe98066f15775f573d718eb84542677f60f9f7de6c49b11e8e812b33afa3`
- `ui/fixture-live.js` `2169269e5358d17cc68e8c70e6d05315009d3585ab74c2d8e6c65354e30758b6`
- `tests/qbe-live-recovery.test.cjs` `d822ce3a412cc4e54bd5b8e93d1b0fcc8168c90c8087940f07f8eb95e19d01dc`

Execution logs SHA-256
- [QA-0355-recovery.tap](evidence/QA-0355-recovery.tap) `8c2368b905d9493c1fddc488e7598b0b7c5bea3525d1c5ac980ebf3cf72c17b2`
- [QA-0355-python.log](evidence/QA-0355-python.log) `3f9df14a3387bdb3bf945f9ca5e1d01e342b19ea45416b2d39a682d50616d38c`
