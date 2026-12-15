#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/yayyuverse}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/yayyuverse}"
COMPOSE_FILE="$APP_DIR/docker-compose.production.yml"
PROJECT_NAME="${COMPOSE_PROJECT_NAME:-yayyuverse}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

if [ ! -f "$APP_DIR/.env" ]; then
	echo "Missing $APP_DIR/.env" >&2
	exit 1
fi

set -a
# shellcheck disable=SC1091
source "$APP_DIR/.env"
set +a

cd "$APP_DIR"

docker compose -f "$COMPOSE_FILE" exec -T postgres \
	pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB" | gzip > "$BACKUP_DIR/db-$STAMP.sql.gz"

docker run --rm \
	-v "${PROJECT_NAME}_cms_app_data:/data:ro" \
	-v "$BACKUP_DIR:/backup" \
	alpine:3.20 tar czf "/backup/cms-app-data-$STAMP.tar.gz" -C /data .

docker run --rm \
	-v "${PROJECT_NAME}_cms_media:/data:ro" \
	-v "$BACKUP_DIR:/backup" \
	alpine:3.20 tar czf "/backup/cms-media-$STAMP.tar.gz" -C /data .

find "$BACKUP_DIR" -mindepth 1 -maxdepth 1 -type f -mtime +14 -delete
chmod 600 "$BACKUP_DIR"/* 2>/dev/null || true

echo "Backup complete: $STAMP"
