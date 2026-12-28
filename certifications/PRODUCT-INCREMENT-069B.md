# Product increment 069B

The mandatory policy-binding regression now expects the entire reserved run
to reject when its policy changes. The test also checks that the attempted
fetch is blocked and that a stale policy cannot start a new run.

The earlier 069A workflow passed the new boundary tests, both P0 commands,
and the WooCommerce job. The mandatory gate stopped on the old expectation.
The corrected checkpoint remains conditional on all CI jobs passing.
