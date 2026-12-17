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

cd "$APP_DIR"

# Content lives in Git and media lives in Cloudflare R2; back up Caddy state and server env.
docker run --rm \
	-v "${PROJECT_NAME}_caddy_data:/data:ro" \
	-v "$BACKUP_DIR:/backup" \
	alpine:3.20 tar czf "/backup/caddy-data-$STAMP.tar.gz" -C /data .

docker run --rm \
	-v "${PROJECT_NAME}_caddy_config:/data:ro" \
	-v "$BACKUP_DIR:/backup" \
	alpine:3.20 tar czf "/backup/caddy-config-$STAMP.tar.gz" -C /data .

cp "$APP_DIR/.env" "$BACKUP_DIR/server-env-$STAMP"

find "$BACKUP_DIR" -mindepth 1 -maxdepth 1 -type f -mtime +14 -delete
chmod 600 "$BACKUP_DIR"/* 2>/dev/null || true

echo "Backup complete: $STAMP"
