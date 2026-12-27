# Product increment 075

Visual captures now require private operator-owned storage. A capture state
prevents an interrupted or failed run from presenting an old comparison as
current. Client audits check the scope, PNG structure, dimensions and hashes
of completed visual evidence. Legacy unsigned references still need independent
trust provisioning for production use.

Comparison ledgers are read, updated and replaced under a kernel file lock.
Failed calculations preserve the previous ledger. Linux or WSL with flock is
required for writes. The static export inventory includes delegated writers.

The new tests cover privacy, interrupted state, comparison concurrency and
real Chromium captures. The workflow also runs the existing comparison and
browser checks. Completion of the remaining checkpoints requires additional
route-level or external acceptance evidence.

The first CI run found a duplicate local declaration and a pinned source
hash conflict. The mask policy now lives in a shared module, preserving the
pinned screenshot source. The comparison command uses one coverage binding.
