# Product increment 127

A fixture-only API checker uses the reserved HTTP runner to compare the
observed response with an explicit status, JSON schema and latency contract.
It blocks redirects and returns classified results without exposing response
bodies. The local tests cover positive and negative status and schema cases,
missing authorization, invalid paths and a foreign redirect with zero hits.
The [local output](../evidence/QA-0388-local.tap) records six passing tests,
including the 401, 403 and 429 stop tests from the previous increment.

These are local observations related to ECJA-T102, ECJA-T103 and ECJA-T105.
They do not establish merchant authorization, a real store run or complete
acceptance of the 121-case catalog. FIX-005-05 remains partial and the product
register remains 55 verified, 30 partial and 7 blocked. Fresh independent CI
and review are required.
