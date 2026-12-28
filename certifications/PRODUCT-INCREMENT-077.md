# Product increment 077

The public-runner dependency installation is now divided into npm, system
dependencies and browser downloads. Each stage has a time limit and stops
on failure. Mandatory verification remains unchanged.

Offline tests cover command selection, failure propagation, unknown stages
and the workflow's required stages. The Python suite passed 64/64.

A separate local attempt at the 42 mandatory suites passed 25/42. The other
17 reported missing Playwright browser executables. The complete runtime
gate remains incomplete on this machine. The source digest was unchanged
during the attempt.

The previous public-runner job was still in its combined installation step
after more than 15 minutes. Its exact failing command was not available.
The separated stages make the next run diagnosable. QA-0305 awaits
independent verification. The product register remains 55/92.
