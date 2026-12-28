# Client PDF privacy checks

The release guard checks visible text and the document structure of the exact
PDF bytes. Poppler inspects standard and custom metadata, reported page links,
named embedded files and JavaScript. Unknown metadata fields, XMP, attachments,
JavaScript, encryption and links with credentials, queries or fragments are
refused. Metadata and allowed links also pass the structured privacy checks.
The guard also scans PDF names, including hexadecimal name encodings, for
active actions. It rejects compressed object streams and forms. This scan is
conservative and can also reject matching names inside strings or streams.

The tools require a private temporary directory and remove it after inspection.
Missing tools, malformed output and timeouts stop release. The runtime
preflight checks for pdfdetach alongside the other Poppler tools.

The check cannot identify personal information in arbitrary raster pixels or
prove that every PDF action is reported by Poppler. Image provenance and human
review remain separate requirements. These checks do not certify every exporter.
