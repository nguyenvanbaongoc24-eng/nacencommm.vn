#!/usr/bin/env bash
# Vercel Ignored Build Step
# Exit 0 = Bỏ qua build (tiết kiệm build & không gửi email lỗi)
# Exit 1 = Tiếp tục build

set -euo pipefail

BRANCH="${VERCEL_GIT_COMMIT_REF:-}"
PR_ID="${VERCEL_GIT_PULL_REQUEST_ID:-}"

echo "[vercel-ignore] branch=${BRANCH} pr_id=${PR_ID}"

# 1. Chỉ build nhánh main hoặc nhánh đang mở Pull Request
if [[ "$BRANCH" != "main" && -z "$PR_ID" ]]; then
  echo "[vercel-ignore] Skip: không phải main và không có PR."
  exit 0
fi

# 2. Bỏ qua nếu chỉ thay đổi docs/, tests/, research/ hoặc file *.md
if git rev-parse --verify HEAD^ >/dev/null 2>&1; then
  CHANGED_APP_FILES=$(git diff --name-only HEAD^ HEAD -- \
    ':!docs/**' ':!tests/**' ':!research/**' ':!*.md' ':!.github/**' || true)
  if [[ -z "$CHANGED_APP_FILES" ]]; then
    echo "[vercel-ignore] Skip: chỉ thay đổi tài liệu/test (docs/, tests/, research/, *.md)."
    exit 0
  fi
fi

echo "[vercel-ignore] Proceed with build."
exit 1
