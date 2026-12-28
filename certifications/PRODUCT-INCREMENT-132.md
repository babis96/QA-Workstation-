# Product increment 132

The shared fixture stop store now checks the file identity and private
permissions while a runner is active. If the file is replaced or becomes
unsafe, the stop monitor aborts the active request. The
[local regression output](../evidence/QA-0391-local.tap) records seven passing
tests, including replacement during an in-flight loopback request. The real
browser stop test and independent CI remain pending.

Only configured, cooperating fixture runners are covered. FIX-005-05 remains
partial and the register remains 55 verified, 30 partial and 7 blocked.
