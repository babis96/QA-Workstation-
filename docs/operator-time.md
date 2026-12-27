# Operator and machine time

The fixture execution boundary records machine elapsed time in the existing private
SQLite store after authorization. Each execution has its own session. An execution
that throws is recorded as failed when the clock remains comparable. A process
crash leaves an active session that must be explicitly abandoned as incomplete.
Use the report to find its session and revision, then use `abandon-machine`.
These records do not authorize any execution or certify a customer outcome.

Operators can record local sessions with `node scripts/qa-work-time.mjs`.
Use an absolute path to the existing private database, then the tenant, order and
run identifiers. The commands below show the remaining arguments.

| Action | Arguments |
| --- | --- |
| Start | `start <session> <stage> <actor>` |
| Pause | `pause <session> <revision> <actor>` |
| Resume | `resume <session> <revision> <actor>` |
| Finish | `finish <session> <revision> <actor> completed` |
| Abandon | `abandon <session> <revision> <actor>` |
| Abandon interrupted machine | `abandon-machine <session> <revision>` |
| Report | `report` |

Each transition returns the next revision. Pause when work is interrupted.
The same actor cannot have two active operator sessions within a tenant.
A resumed session can be in a different process on Linux when the boot ID and
monotonic clock remain comparable. Other platforms use a process-local clock
identity. A clock change prevents counting the uncertain interval. Abandon the
session and start a new one. Failed, active, paused and abandoned sessions prevent
target comparison. Reports exclude open intervals and sum completed intervals by
stage. Machine and operator time may overlap and are reported separately.

The CLI requires a private, owned, regular database in a private directory.
Use opaque identifiers, never names or customer data. Actor identifiers are
operator assertions, not authenticated identities. SQLite events are protected
against ordinary updates and deletes by triggers, but a database administrator
can alter the database. Independently trusted observation and real operator
participation are required to certify the 30-minute target. The report never
issues a certification.
