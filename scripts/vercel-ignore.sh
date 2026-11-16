#!/usr/bin/env bash
set -euo pipefail

# Vercel skips a build only when this command exits 0. Keep the branch policy
# explicit so a new branch cannot generate Preview deployments unexpectedly.
branch="${VERCEL_GIT_COMMIT_REF:-}"
pull_request="${VERCEL_GIT_PULL_REQUEST_ID:-}"

case "$branch" in
  main)
    ;;
  feat/ag-*|feat/codex-*)
    if [ -z "$pull_request" ]; then
      echo "Skipping: feature branches need an open pull request for Preview."
      exit 0
    fi
    ;;
  *)
    echo "Skipping: branch '$branch' is not in the Vercel Preview allowlist."
    exit 0
    ;;
esac

previous_sha="${VERCEL_GIT_PREVIOUS_SHA:-}"
current_sha="${VERCEL_GIT_COMMIT_SHA:-HEAD}"

# First deployment and shallow checkouts build rather than risking a false skip.
if [ -z "$previous_sha" ] || ! git cat-file -e "${previous_sha}^{commit}" 2>/dev/null; then
  echo "Building: no previous commit is available for a safe changed-path check."
  exit 1
fi

if git diff --quiet "$previous_sha" "$current_sha" -- \
  app components data lib public types \
  package.json package-lock.json next.config.ts tsconfig.json vercel.json \
  scripts/build-web.mjs scripts/vercel-ignore.sh; then
  echo "Skipping: only non-web paths changed."
  exit 0
fi

echo "Building: web-relevant files changed."
exit 1
