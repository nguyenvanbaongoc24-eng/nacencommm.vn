#!/usr/bin/env bash
set -euo pipefail

: "${PGHOST:?PGHOST is required}"
: "${PGDATABASE:?PGDATABASE is required}"
: "${PGUSER:?PGUSER is required}"
: "${PGPASSWORD:?PGPASSWORD is required}"
: "${BACKUP_FILE:?BACKUP_FILE is required}"
: "${BACKUP_IDENTITY_FILE:?BACKUP_IDENTITY_FILE is required}"
: "${RESTORE_ENVIRONMENT:?RESTORE_ENVIRONMENT is required}"

[[ "$RESTORE_ENVIRONMENT" != "production" ]] || { echo "Refusing restore to production." >&2; exit 1; }
[[ "$CONFIRM_RESTORE" == "RESTORE_TO_NONPRODUCTION" ]] || { echo "Set CONFIRM_RESTORE=RESTORE_TO_NONPRODUCTION." >&2; exit 1; }
[[ -f "$BACKUP_FILE" && -f "$BACKUP_IDENTITY_FILE" ]] || { echo "Backup or identity file missing." >&2; exit 1; }
command -v age >/dev/null
command -v pg_restore >/dev/null

if [[ -f "${BACKUP_FILE}.sha256" ]]; then
  (cd "$(dirname "$BACKUP_FILE")" && sha256sum --check "$(basename "${BACKUP_FILE}.sha256")")
fi

age --decrypt --identity "$BACKUP_IDENTITY_FILE" "$BACKUP_FILE" | pg_restore --clean --if-exists --no-owner --no-privileges --dbname="$PGDATABASE"
echo "Restore completed only for non-production target: $RESTORE_ENVIRONMENT"
