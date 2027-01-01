# Client PDF privacy checks

The release guard checks visible text and the document structure of the exact
PDF bytes. Poppler inspects standard and custom metadata, reported page links,
named embedded files and JavaScript. Unknown metadata fields, XMP, attachments,
JavaScript, encryption and links with credentials, queries or fragments are
refused. Metadata and allowed links also pass the structured privacy checks.

The pinned pypdf parser inspects names in all indexed PDF objects, including
nested dictionaries and arrays. It decodes PDF name escapes and ignores
literal strings, comments and stream payloads. Actions, forms, embedded files,
object streams and incremental updates are refused. Parser warnings, malformed
objects, unavailable tools and timeouts stop release. The parser runs in a
separate process without logging document content.

Install the parser in the repository-local environment before running tests or
the application.

```bash
bash scripts/qa-pdf-parser-setup.sh
```

This requires Python 3 and its venv support. For an existing managed Python
environment, install `requirements-pdf.txt` there and set `QA_PDF_PYTHON` to
the interpreter path. The runtime verifies the exact parser version. CI uses
the same setup through `scripts/qa-ci-setup.sh npm`.

The tools require a private temporary directory and remove it after inspection.
The runtime preflight checks the parser and Poppler tools. These checks cannot
identify personal information in arbitrary raster pixels or establish the
safety of every PDF exporter. Image provenance and human review remain separate
requirements.
