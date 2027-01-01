#!/usr/bin/env bash
# Install the pinned PDF parser in a repository-local environment.
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ -n "${QA_PDF_PYTHON:-}" ]]; then
  "$QA_PDF_PYTHON" lib/client-pdf-names.py --check
  exit
fi
python=./.qa-pdf-venv/bin/python
if [[ -x ./.qa-pdf-venv/Scripts/python.exe ]]; then python=./.qa-pdf-venv/Scripts/python.exe; fi
if [[ -x "$python" ]] && "$python" lib/client-pdf-names.py --check >/dev/null 2>&1; then
  echo 'Pinned PDF parser already available'
  exit 0
fi
if [[ ! -x "$python" ]]; then
  if ! python3 -m venv .qa-pdf-venv; then
    if [[ "${CI:-}" != true ]]; then
      echo 'Python venv is required. Install python3-venv and rerun setup.' >&2
      exit 1
    fi
    if [[ $(id -u) == 0 ]]; then
      apt-get update -qq
      apt-get install -y --no-install-recommends python3-venv
    else
      sudo apt-get update -qq
      sudo apt-get install -y --no-install-recommends python3-venv
    fi
    python3 -m venv .qa-pdf-venv
  fi
fi
if [[ -x ./.qa-pdf-venv/Scripts/python.exe ]]; then python=./.qa-pdf-venv/Scripts/python.exe; fi
"$python" -m pip install --disable-pip-version-check --only-binary=:all: -r requirements-pdf.txt
"$python" lib/client-pdf-names.py --check
