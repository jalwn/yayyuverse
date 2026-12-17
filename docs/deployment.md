# Deployment

Production runs on a single Ubuntu VPS using Docker Compose (`blog` + `caddy`) and Cloudflare DNS.

## Current production

- Domain: https://yayyu.com (www redirects to apex)
- Editor: https://yayyu.com/_studio (GitHub OAuth; moderators only)
- `admin.yayyu.com` → redirects to https://yayyu.com/_studio
- Media: Cloudflare R2 bucket `yayyu-media`, public URL https://media.yayyu.com
- VPS: Hostinger `189.31.81.19`, Ubuntu 26.04 LTS, timezone `Indian/Maldives`
- Local SSH alias: `ssh hostinger-yayyu`
- App directory: `/opt/yayyuverse`
- Repository: `https://github.com/jalwn/yayyuverse.git` (public, deploys from `main`)
- Compose file: `docker-compose.production.yml` (`blog`, `caddy`)
- Caddyfile: `deploy/Caddyfile`
- Dockerfile: `blog/Dockerfile` (Bun build → Node 24 slim runtime)

## Architecture

```text
Internet
  ├── yayyu.com / www.yayyu.com ──► Caddy ──► Nuxt SSR (blog:3000)
  ├── admin.yayyu.com ───────────► Caddy ──► redirect to /_studio
  └── media.yayyu.com ───────────► Cloudflare R2 (custom domain)

Docker internal network:
  caddy ──► blog
```

Caddy automatically issues/renews Let's Encrypt certificates. `www.yayyu.com` permanently redirects to `https://yayyu.com`.

## DNS (Cloudflare)

Nameservers: `elinore.ns.cloudflare.com`, `george.ns.cloudflare.com`.

| Host | Type | Value | Proxy |
| --- | --- | --- | --- |
| `@` (`yayyu.com`) | A | `189.31.81.19` | DNS only |
| `www` | A | `189.31.81.19` | DNS only |
| `admin` | A | `189.31.81.19` | DNS only |
| `media` | R2 custom domain | R2 bucket `yayyu-media` | Proxied by R2 |
| `@` | MX | `fwd1.porkbun.com` (10), `fwd2.porkbun.com` (20) | DNS only |
| `@` | TXT | `v=spf1 include:_spf.porkbun.com ~all` | DNS only |

## Server secrets (never in Git)

| Path | Contents |
| --- | --- |
| `/opt/yayyuverse/.env` | Studio OAuth (`NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID`, `_SECRET`, `_MODERATORS`, `_SESSION_SECRET`), R2 (`S3_*`, `NUXT_PUBLIC_STUDIO_MEDIA_PUBLIC_URL`), `NUXT_PUBLIC_SITE_URL`; legacy `POSTGRES_*` retained for rollback |
| `/opt/yayyuverse/.env.pre-studio.bak` | Pre-cutover server env backup (root-only) |
| `/root/yayyuverse-admin-credentials.txt` | Legacy Orchard admin credentials (root-only) |
| `/opt/yayyuverse/cms/appsettings.Production.json` | Legacy Orchard config (archived, root-only) |

`NUXT_STUDIO_AUTH_GITHUB_MODERATORS` currently contains `oldmanscreaming@gmail.com,jalwan.waheed@gmail.com,rayyaibrahim97@gmail.com`. `NUXT_STUDIO_AUTH_SESSION_SECRET` must be at least 32 characters.

GitHub OAuth App callback URL: `https://yayyu.com/__nuxt_studio/auth/github`.

## Persistent volumes

Active:

- `yayyuverse_caddy_data`, `yayyuverse_caddy_config` — TLS certs/config

Legacy (retained for rollback, not mounted by production Compose):

- `yayyuverse_pgdata` — legacy PostgreSQL data
- `yayyuverse_cms_app_data`, `yayyuverse_cms_media`, `yayyuverse_cms_keys` — legacy Orchard data/media/keys

Never run `docker compose -f docker-compose.production.yml down -v` in production — it deletes the active volumes.

## Deploying changes

1. Content changes: publish in Nuxt Studio at https://yayyu.com/_studio (commits to `main`) or push to `main`.
2. Code changes: merge/push to `main`.
3. GitHub Actions runs typecheck + build and then SSHes to the VPS (`deploy` forced command).

`deploy/deploy.sh` runs on the server:

1. `git pull --ff-only origin main`
2. `docker compose -f docker-compose.production.yml build`
3. `docker compose -f docker-compose.production.yml up -d --remove-orphans`
4. `docker compose -f docker-compose.production.yml up -d --force-recreate --no-deps caddy` (recreates Caddy so the single-file Caddyfile bind mount picks up changes)
5. `docker image prune -f`

> `/opt/yayyuverse` tracks `origin/main`; ignored server files (`.env`, legacy `cms/appsettings.Production.json`, `.env.pre-studio.bak`) are preserved across pulls.

Manual deploy from local machine:

```bash
git push origin main
just deploy
# or: ssh hostinger-yayyu 'cd /opt/yayyuverse && just prod-deploy'
```

## Content and media backups

- **Content**: versioned in Git (`blog/content/`); GitHub is the source of truth.
- **Media**: Cloudflare R2 bucket `yayyu-media` (no VPS backup needed; keep R2 credentials secure).
- **Server config**: `/opt/yayyuverse/.env` (root-only, not in Git).

`deploy/backup.sh` (daily cron at 03:00 Maldives, log `/var/log/yayyuverse-backup.log`) now backs up:

- Caddy data and config volumes
- Server `.env`

Destination `/var/backups/yayyuverse` (root-only), 14-day retention. Legacy Orchard/Postgres backup archives from before cutover remain until pruned by retention; they are not actively produced anymore.

Manual backup:

```bash
ssh hostinger-yayyu '/opt/yayyuverse/deploy/backup.sh'
# or locally
just backup
```

Backups include server secrets; keep the backup directory restricted.

## Rollback

Legacy Orchard source (`cms/`) and volumes are kept, and `.env.pre-studio.bak` preserves pre-cutover env. If needed, restore the previous Compose/Caddy files from Git history and start the `postgres`/`cms` services again; do not delete legacy volumes until the new setup has been stable.

## Security

- UFW allows only 22/tcp, 80/tcp, 443/tcp, 443/udp
- SSH: `PasswordAuthentication no`, `PermitRootLogin prohibit-password`, key-only login
- No PostgreSQL/Orchard containers or port 5050 in production Compose
- Studio access restricted by GitHub OAuth + moderator email allowlist; OAuth requests `public_repo`
- R2 API token is scoped to `yayyu-media` with Object Read & Write
- No production secrets in Git

## CI/CD (GitHub Actions)

Workflow `.github/workflows/deploy.yml` runs on push to `main` (or manual dispatch):

1. Checkout + Bun install
2. `npx nuxi typecheck`
3. `bun run build`
4. SSH to VPS with `VPS_HOST`/`VPS_USER`/`VPS_SSH_PRIVATE_KEY` from GitHub Environment `production` and run the forced deploy script.

The check job builds without production secrets: `blog/modules/r2-blob.ts` provides a local filesystem fallback for prerender/CI, while runtime containers read R2 credentials from server `.env`.

## Adding Yayyu as editor

Final step: Yayyu creates/uses her GitHub account (primary email must match a moderator email such as `rayyaibrahim97@gmail.com`) and is added as a collaborator with Write access on `jalwn/yayyuverse`. She can then sign in at https://yayyu.com/_studio and publish.
