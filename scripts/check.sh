#!/usr/bin/env bash
# Runs every check: the Bun tests (schema baseline, append-only URI/route baseline, determinism, release checks),
# independent-parser checks (xmllint, feedparser, duckdb, sqlite3, awk, frictionless, vnu), the Python tests,
# ruff, shellcheck and the type check. It runs them all, names each that fails, and exits non-zero if any failed.
# It writes nothing into the repository.
#
# Optional overrides for environments without PyPI wheels (such as NixOS CI):
#   CHECK_PYTHON        a Python that has numpy, openpyxl and beautifulsoup4
#   CHECK_RUFF          a ruff program
#   CHECK_FRICTIONLESS  a frictionless program (or "skip" if unavailable offline)
#   CHECK_VNU           a vnu program (or "skip" if unavailable offline)
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
export PYTHONDONTWRITEBYTECODE=1

failed=()
built_tmp=$(mktemp -d)
trap 'rm -rf "${built_tmp}"' EXIT

if [ -n "${CHECK_PYTHON:-}" ]; then
  prices_python=("$CHECK_PYTHON")
  tampines_python=("$CHECK_PYTHON")
  validate_python=("$CHECK_PYTHON")
else
  prices_python=(uv run --no-project --with-requirements scripts/prices/requirements.txt python)
  tampines_python=(uv run --no-project --with beautifulsoup4 python)
  validate_python=(uv run --no-project --with feedparser --with duckdb python)
fi
if [ -n "${CHECK_RUFF:-}" ]; then
  ruff=("$CHECK_RUFF")
elif command -v ruff >/dev/null 2>&1; then
  ruff=(ruff)
else
  ruff=(uvx ruff)
fi
if [ -n "${CHECK_FRICTIONLESS:-}" ]; then
  frictionless_cmd=("$CHECK_FRICTIONLESS")
elif command -v frictionless >/dev/null 2>&1; then
  frictionless_cmd=(frictionless)
else
  frictionless_cmd=(uvx --from frictionless frictionless)
fi
if [ -n "${CHECK_VNU:-}" ]; then
  vnu_cmd=("$CHECK_VNU")
elif command -v vnu >/dev/null 2>&1; then
  vnu_cmd=(vnu)
else
  vnu_cmd=(bunx vnu-jar)
fi

run() {
  local name=$1
  shift
  echo "== $name"
  if ! "$@"; then failed+=("$name"); fi
}

type_check() {
  if [ ! -x node_modules/.bin/tsc ]; then
    bun install --frozen-lockfile --silent || return 1
  fi
  bun node_modules/.bin/tsc -p tsconfig.json
}

build_temp() {
  bun src/build.ts --out "${built_tmp}"
}

check_leaks() {
  bun scripts/check-leaks.ts "${built_tmp}"
}

check_xml() {
  if command -v xmllint >/dev/null 2>&1; then
    xmllint --noout "${built_tmp}/atom.xml" "${built_tmp}/sitemap.xml"
  elif [ -n "${CI:-}" ]; then
    echo "xmllint not installed in CI" >&2
    return 1
  else
    echo "xmllint not installed; skipping standalone xmllint check"
  fi
}

check_parsers() {
  if [ -n "${CHECK_PYTHON:-}" ] && ! "${validate_python[@]}" -c "import feedparser, duckdb" >/dev/null 2>&1; then
    if [ -n "${CI:-}" ]; then
      echo "CHECK_PYTHON lacks feedparser or duckdb in CI" >&2
      return 1
    fi
    echo "CHECK_PYTHON lacks feedparser or duckdb; skipping parser check"
    return 0
  fi
  "${validate_python[@]}" scripts/api/validate.py "${built_tmp}"
}

check_frictionless() {
  if [ "${frictionless_cmd[0]}" = "skip" ]; then
    echo "skipping frictionless (CHECK_FRICTIONLESS=skip)"
    return 0
  fi
  if [ -n "${CHECK_PYTHON:-}" ] && ! command -v "${frictionless_cmd[0]}" >/dev/null 2>&1; then
    if [ -n "${CI:-}" ]; then
      echo "frictionless not available in CI" >&2
      return 1
    fi
    echo "frictionless not available in CHECK_PYTHON environment; skipping"
    return 0
  fi
  "${frictionless_cmd[@]}" validate "${built_tmp}/api/datapackage.json"
}

check_vnu() {
  if [ "${vnu_cmd[0]}" = "skip" ]; then
    echo "skipping vnu (CHECK_VNU=skip)"
    return 0
  fi
  if [ -n "${CHECK_PYTHON:-}" ] && ! command -v "${vnu_cmd[0]}" >/dev/null 2>&1; then
    if [ -n "${CI:-}" ]; then
      echo "vnu not available in CI" >&2
      return 1
    fi
    echo "vnu not available in CHECK_PYTHON environment; skipping"
    return 0
  fi
  find "${built_tmp}" -name "*.html" -print0 | xargs -0 "${vnu_cmd[@]}" --errors-only
}

run "bun test" bun test
run "build into temp dir" build_temp
run "privacy leak and link check" check_leaks
run "xml well-formedness" check_xml
run "independent parsers" check_parsers
run "frictionless validate" check_frictionless
run "vnu html validation" check_vnu
run "prices tests" "${prices_python[@]}" -m unittest discover -s scripts/prices
run "tampines tests" "${tampines_python[@]}" -m unittest discover -s scripts/tampines
run "singapore food tests" "${tampines_python[@]}" -m unittest discover -s scripts/singapore-food
run "questions tests" "${CHECK_PYTHON:-python3}" -m unittest discover -s tests/questions
run "shellcheck" shellcheck scripts/check.sh scripts/deploy.sh tests/questions/fetch.sh
run "ruff" "${ruff[@]}" check --no-cache --select F scripts tests
run "type check" type_check

if [ "${#failed[@]}" -gt 0 ]; then
  echo "Failed: ${failed[*]}"
  exit 1
fi
echo "All checks passed."
