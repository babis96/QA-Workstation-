# V4 physical comparison

The approved reference is the owner-supplied PDF identified by
`dashboard/premium-design-lock.json`. Its first nine pages are the report.
The last three pages are implementation specifications and stay out of client
deliveries. Keep the original PDF outside Git.

Generate a synthetic proof using the existing renderer and a new path in a
private directory. Then compare it with the original using Poppler
`pdfinfo` and `pdftoppm`.

~~~sh
node scripts/render-premium-design-proof.mjs /absolute/private/v4-proof.pdf
node scripts/compare-premium-v4-reference.mjs \
  --reference /absolute/private/owner-reference.pdf \
  --candidate /absolute/private/v4-proof.pdf
~~~

The comparison checks the reference digest, A4 dimensions and expected page
counts. It reports per-page pixel differences and bounds for the navy, red and
green color groups. Differences also reflect text, antialiasing and rasterizer
behavior. Inspect the pages visually at the same scale before recording a
decision. A comparison cannot grant visual approval or authorize release.

The 2027-01-01 local comparison used an alternate Chromium 158 build because
the pinned Chromium download was unavailable. The nine report pages showed
visible differences in typography, alignment, chart labels and detail density.
This observation does not establish parity with the pinned browser. Preserve
the V4 lock and the existing owner review requirement. Repeat with the pinned
browser and obtain the required review before approving client delivery.
