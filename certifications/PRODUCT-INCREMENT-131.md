# Product increment 131

Configured fixture runners can share a private central stop store while using
separate data stores. The host-stop command initializes, stops, resumes and
reports that control store. Each configured reserved runner watches its own
execution store and the central stop generation for HTTP, TLS and browser
work. Policies without the optional control-store path retain their behavior.

The [local test output](../evidence/QA-0391-local.tap) records six passing
checks. Two real subprocesses with different data stores stopped in-flight
loopback HTTP work after a central stop and did not send their next request.
The tests also reject missing, linked and non-private control stores. A real
browser stop test was added, but local Playwright browser binaries are not
available in this environment. It requires the GitHub CI runner.

This mechanism covers cooperating configured fixture runners. It does not
stop unrelated programs or unconfigured policies. Independent CI is pending.
FIX-005-05 remains partial and the register remains 55 verified, 30 partial
and 7 blocked.
