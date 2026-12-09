#!/usr/bin/env bash
# Vercel Ignored Build Step
# Exit 0 = Bỏ qua build (không deploy, không gửi email lỗi)
# Exit 1 = Tiếp tục build

set -euo pipefail

BRANCH="${VERCEL_GIT_COMMIT_REF:-}"
PR_ID="${VERCEL_GIT_PULL_REQUEST_ID:-}"

echo "[vercel-ignore] branch=${BRANCH} pr_id=${PR_ID}"

# 1. Production trên nhánh main KHÔNG BAO GIỜ bị bỏ qua
if [[ "$BRANCH" == "main" ]]; then
  echo "[vercel-ignore] Proceed: main branch (Production) always builds."
  exit 1
fi

# 2. Nhánh khác main: chỉ build khi đang có Pull Request
if [[ -z "$PR_ID" ]]; then
  echo "[vercel-ignore] Skip: nhánh không phải main và không có PR."
  exit 0
fi

# 3. Nhánh có PR: bỏ qua nếu chỉ thay đổi docs/, tests/, research/, .github/ hoặc *.md
if git rev-parse --verify HEAD^ >/dev/null 2>&1; then
  CHANGED_APP_FILES=$(git diff --name-only HEAD^ HEAD -- \
    ':!docs/**' ':!tests/**' ':!research/**' ':!*.md' ':!.github/**' || true)
  if [[ -z "$CHANGED_APP_FILES" ]]; then
    echo "[vercel-ignore] Skip: PR chỉ thay đổi tài liệu/test (docs/, tests/, research/, *.md)."
    exit 0
  fi
fi

echo "[vercel-ignore] Proceed: PR có thay đổi mã ứng dụng."
exit 1
