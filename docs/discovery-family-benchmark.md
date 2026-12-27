# Synthetic discovery benchmark

The corpus contains 30 named synthetic families and 60 individually written
pages. Each family has one fixed split. There are 15 training, 5 validation
and 10 test families. The validator rejects duplicate IDs, identical pages
and duplicate page structures after removing text. Platform labels and
ambiguous matches are stored with each family.

The browser test serves the pages on loopback and runs the existing read-only
discovery path on every page. The policy test checks the 20 order scenarios
against nine forbidden actions each. Full synthetic order execution is
covered separately by H-07.

These fixtures do not establish independence of real merchant installations
or externally reviewed labels. No live sites are contacted.
