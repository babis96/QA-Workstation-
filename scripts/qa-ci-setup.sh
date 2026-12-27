#!/usr/bin/env bash
# Public standard CI runner only. Every stage must succeed before tests run.
set -euo pipefail
stage=${1:-}
[[ $# == 1 ]] || { echo 'Usage: qa-ci-setup.sh npm|system|browsers' >&2; exit 2; }
bounded() {
  local seconds=$1
  shift
  printf 'CI setup running %s\n' "$1"
  timeout --signal=TERM --kill-after=20s "$seconds" "$@"
}
case "$stage" in
  npm)
    bounded 360 npm ci --ignore-scripts --no-audit --no-fund
    ;;
  system)
    bounded 480 ./node_modules/.bin/playwright install-deps chromium firefox webkit
    bounded 180 sudo apt-get -o Acquire::Retries=2 -o Acquire::http::Timeout=30 update
    bounded 300 sudo apt-get -o Acquire::Retries=2 -o Acquire::http::Timeout=30 install -y poppler-utils fonts-noto-core
    ;;
  browsers)
    bounded 600 ./node_modules/.bin/playwright install --no-progress chromium firefox webkit
    ;;
  *)
    echo 'Usage: qa-ci-setup.sh npm|system|browsers' >&2
    exit 2
    ;;
esac
