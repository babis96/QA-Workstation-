# Independent mandatory bundle verification

For FIX-007-06, the independent Python gate audit now verifies the current
source against the expected source anchor before and after reading the bundle.
It checks the pinned mandatory manifest and separately supplied receipt digest,
then rechecks every output it read. Linked, public, replaced or oversized files
are rejected. POSIX ownership and permissions are checked directly. Windows
uses the existing native ACL checker.

The shared source verification code still checks the complete tracked source
set and its bytes independently in Python. The Node enumeration supplies the
canonical order used by the existing source digest. The independent CI runner
writes its temporary outputs with private file permissions.

Local verification ran 155 Python tests, including source changes, receipt
substitution and linked or public files. Two targeted Node gate tests passed.
The independently calculated source digest matched the Node digest. Backlog
lint, FIX audit, implementation trace, verification handoff and scoped proof
checks passed after regenerating the affected inventories.

The complete browser and independent CI runs are required for this source
change. The local environment did not have the pinned Playwright browsers.
No checkpoint was finished, and original acceptance and independent review
requirements remain unchanged.
