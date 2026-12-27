# Product increment 071

The operations pipeline runs a fixed set of local checks with a reduced
child environment. Separately authorized browser, network and AI checks are
recorded as skipped and prevent a GO verdict. Private report publication
requires an explicitly configured output directory and refuses collisions.
The dashboard and QA Hub use a summary-only mode that writes no reports.

The live-demo command validates all approved origins and output collisions
before any request. Its regression uses an injected mock fetch. Reports
are written privately and contain only checked fields. No external
requests or paid calls are part of this verification.

The workflow tests the actual local checks, incomplete verdict, private
publication, preservation of existing files, and the mocked demo boundary.
Other export routes and real customer evidence remain open.
