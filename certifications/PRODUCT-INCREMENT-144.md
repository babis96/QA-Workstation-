# Repository workflow housekeeping

The historical public demo workflow continues to run its existing tests on main pushes and its daily schedule. Its public repository commits, issue updates and external notifications now require separate, explicit workflow-dispatch inputs, each disabled by default. A manual publication uses an ordinary push, so a concurrent main update is rejected instead of resolved with `rebase -X theirs`.

This change does not alter a product acceptance criterion or mark a FIX complete. It prevents unattended repository publication and messages while retaining the existing demo test. Product verification remains separate. Protected product hashes, independently authorized operations and real WSL verification are still required where their existing gates demand them.
