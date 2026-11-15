#!/usr/bin/env bash
set -euo pipefail

: "${PGHOST:?PGHOST is required}"
: "${PGDATABASE:?PGDATABASE is required}"
: "${PGUSER:?PGUSER is required}"
: "${PGPASSWORD:?PGPASSWORD is required}"
: "${BACKUP_DIR:?BACKUP_DIR is required}"
: "${BACKUP_ENCRYPTION_RECIPIENT:?BACKUP_ENCRYPTION_RECIPIENT is required}"

KEEP_COUNT="${BACKUP_KEEP_COUNT:-14}"
REMOTE="${BACKUP_RCLONE_REMOTE:-}"
[[ "$BACKUP_DIR" != "/" && "$BACKUP_DIR" != "" ]] || { echo "Refusing unsafe BACKUP_DIR" >&2; exit 1; }
[[ "$KEEP_COUNT" =~ ^[1-9][0-9]*$ ]] || { echo "BACKUP_KEEP_COUNT must be a positive integer" >&2; exit 1; }
command -v pg_dump >/dev/null
command -v age >/dev/null

mkdir -p "$BACKUP_DIR"
timestamp="$(date -u +%Y%m%dT%H%M%SZ)"
archive="$BACKUP_DIR/cms-${timestamp}.dump.age"
checksum="${archive}.sha256"

umask 077
pg_dump --format=custom --no-owner --no-privileges | age --encrypt --recipient "$BACKUP_ENCRYPTION_RECIPIENT" > "$archive"
sha256sum "$archive" > "$checksum"

if [[ -n "$REMOTE" ]]; then
  command -v rclone >/dev/null
  rclone copy --immutable "$archive" "$checksum" "$REMOTE"
fi

mapfile -t archives < <(find "$BACKUP_DIR" -maxdepth 1 -type f -name 'cms-*.dump.age' -printf '%T@ %p\n' | sort -nr | awk '{print $2}')
for ((i=KEEP_COUNT; i<${#archives[@]}; i++)); do
  old="${archives[$i]}"
  rm -f -- "$old" "${old}.sha256"
done

echo "Backup created and encrypted: $(basename "$archive")"
