# Deployment

Production runs on a single Ubuntu VPS using Docker Compose and Caddy.

## Architecture

```text
Internet
  ├── yayyu.com / www.yayyu.com ──► Caddy ──► Nuxt SSR (blog:3000)
  │                                  └─────► /media/* ──► Orchard Core (cms:5050)
  └── admin.yayyu.com ───────────► Caddy ──► Orchard Core admin (cms:5050)

Docker internal network:
  blog ──► cms ──► postgres
```

- VPS: Hostinger, `189.31.81.19`, Ubuntu 26.04 LTS, timezone `Indian/Maldives`
- SSH alias locally: `ssh hostinger-yayyu`
- App directory on VPS: `/opt/yayyuverse`
- Git remote: `https://github.com/jalwn/yayyuverse.git`
- Compose files:
  - `docker-compose.yml` — local PostgreSQL only
  - `docker-compose.production.yml` — `postgres`, `cms`, `blog`, `caddy`
- Caddyfile: `deploy/Caddyfile`
- Dockerfiles: `blog/Dockerfile`, `cms/Dockerfile`

## DNS (Porkbun / Cloudflare DNS)

| Host | Type | Value |
| --- | --- | --- |
| `@` (`yayyu.com`) | A | `189.31.81.19` |
| `www` | A | `189.31.81.19` |
| `admin` | A | `189.31.81.19` |

Caddy obtains and renews HTTPS certificates automatically once DNS points to the VPS.

## Server secrets (not in Git)

| Path | Contents |
| --- | --- |
| `/opt/yayyuverse/.env` | `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` |
| `/opt/yayyuverse/cms/appsettings.Production.json` | Production Orchard config, DB connection string, initial admin credentials |
| `/root/yayyuverse-admin-credentials.txt` | Generated admin usernames/passwords (root-only) |

Committed `cms/appsettings.json` contains dummy placeholders only. Real local credentials live in ignored `cms/appsettings.Development.json`.

## Persistent volumes

- `yayyuverse_pgdata` — PostgreSQL data
- `yayyuverse_cms_app_data` — Orchard `App_Data`
- `yayyuverse_cms_media` — uploaded media (`/app/wwwroot/media`)
- `yayyuverse_caddy_data`, `yayyuverse_caddy_config` — TLS certs/config

Do not run `docker compose down -v` in production — it deletes volumes.

## First-time server setup (already done on current VPS)

```bash
# on VPS as root
git clone https://github.com/jalwn/yayyuverse.git /opt/yayyuverse
cd /opt/yayyuverse

# production secrets created manually (not committed)
# /opt/yayyuverse/.env
# /opt/yayyuverse/cms/appsettings.Production.json

docker compose -f docker-compose.production.yml build
docker compose -f docker-compose.production.yml up -d postgres cms
# complete Orchard setup wizard/recipe
docker compose -f docker-compose.production.yml up -d
```

Orchard initial setup uses the `YayyuBlog` recipe, timezone `Indian/Maldives`, database provider `Postgres`, and internal connection host `postgres`.

## Admin accounts

- **Yayyu** — `rayyaibrahim97@gmail.com` — Administrator / SuperUser
- **Jalwan** — `jalwan.waheed@gmail.com` — Administrator

Credentials are in `/root/yayyuverse-admin-credentials.txt` on the VPS. Admin URL: `https://admin.yayyu.com`.

## Deploying changes

Manual deploy:

```bash
# locally
git push origin main

# then either
just deploy
# or
ssh hostinger-yayyu 'cd /opt/yayyuverse && just prod-deploy'
```

`just prod-deploy` runs `deploy/deploy.sh` on the server: `git pull --ff-only`, `docker compose -f docker-compose.production.yml build`, `up -d`, and image prune.

## Useful just recipes

```bash
just --list

# local
just db-up
just db-down
just cms
just blog
just check

# production (run on VPS or via ssh)
just prod-logs
just prod-restart
just prod-up
just prod-down
just prod-deploy
just prod-backup

# local SSH shortcuts
just deploy
just backup
just ssh
```

## Backups

- Script: `deploy/backup.sh`
- Destination: `/var/backups/yayyuverse` (root-only, outside repo)
- Contents: gzipped `pg_dump`, `App_Data` tar.gz, media tar.gz
- Retention: 14 days (`find ... -mtime +14 -delete`)
- Daily cron: `/etc/cron.d/yayyuverse-backup`

Manual backup:

```bash
ssh hostinger-yayyu '/opt/yayyuverse/deploy/backup.sh'
# or locally
just backup
```

Backups contain `App_Data` and DB data (which include configuration/secrets), so keep the backup directory restricted; offsite encrypted backups can be added later.

## Security

- UFW allows only `22/tcp`, `80/tcp`, `443/tcp`, `443/udp` (SSH key-only)
- PostgreSQL is not published to the host
- CMS port `5050` is bound to `127.0.0.1` only for local admin/debugging; public admin is via `admin.yayyu.com`
- No production secrets in Git; `.env` and `appsettings.Production.json` are gitignored

## CI/CD (GitHub Actions)

Workflow: `.github/workflows/deploy.yml` runs on pushes to `main`:
1. Install Bun dependencies
2. Run typecheck and production build
3. SSH to VPS with a dedicated deploy key stored in GitHub Actions Secrets (`VPS_HOST`, `VPS_USER`, `VPS_SSH_PRIVATE_KEY`)
4. Run `/opt/yayyuverse/deploy/deploy.sh`

Server credentials are never in the public repository.
