#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/yayyuverse}"
COMPOSE_FILE="$APP_DIR/docker-compose.production.yml"

cd "$APP_DIR"

git pull --ff-only origin main

docker compose -f "$COMPOSE_FILE" build
docker compose -f "$COMPOSE_FILE" up -d --remove-orphans
docker compose -f "$COMPOSE_FILE" up -d --force-recreate --no-deps caddy
docker image prune -f
