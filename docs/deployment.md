# Deployment

Production runs on a single Ubuntu VPS using Docker Compose and Caddy.

## Current production

- Domain: https://yayyu.com (www redirects to apex)
- Admin: https://admin.yayyu.com (redirects `/` to `/Admin`, then Orchard login)
- VPS: Hostinger `189.31.81.19`, Ubuntu 26.04 LTS, timezone `Indian/Maldives`
- Local SSH alias: `ssh hostinger-yayyu`
- App directory: `/opt/yayyuverse`
- Repository: `https://github.com/jalwn/yayyuverse.git` (public)
- Compose files:
  - `docker-compose.yml` — default/local PostgreSQL only
  - `docker-compose.production.yml` — `postgres`, `cms`, `blog`, `caddy`
- Caddyfile: `deploy/Caddyfile`
- Dockerfiles: `blog/Dockerfile`, `cms/Dockerfile`

## Architecture

```text
Internet
  ├── yayyu.com / www.yayyu.com ──► Caddy ──► Nuxt SSR (blog:3000)
  │                                  └─────► /media/* ──► Orchard Core (cms:5050)
  └── admin.yayyu.com ───────────► Caddy ──► Orchard Core admin (cms:5050)

Docker internal network:
  blog ──► cms ──► postgres
```

Caddy automatically issues/renews Let's Encrypt certificates. `www.yayyu.com` permanently redirects to `https://yayyu.com`.

## DNS (Porkbun / Cloudflare DNS)

| Host | Type | Value |
| --- | --- | --- |
| `@` (`yayyu.com`) | A | `189.31.81.19` |
| `www` | A | `189.31.81.19` |
| `admin` | A | `189.31.81.19` |

## Server secrets (never in Git)

| Path | Contents |
| --- | --- |
| `/opt/yayyuverse/.env` | `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` |
| `/opt/yayyuverse/cms/appsettings.Production.json` | Production Orchard config, DB connection string, initial admin credentials |
| `/root/yayyuverse-admin-credentials.txt` | Generated admin usernames/passwords (root-only) |

Committed `cms/appsettings.json` contains dummy placeholders only. Local dev secrets live in ignored `cms/appsettings.Development.json`.

Retrieve admin credentials on the server:

```bash
ssh hostinger-yayyu 'cat /root/yayyuverse-admin-credentials.txt'
```

## Admin accounts

- **Yayyu** — `rayyaibrahim97@gmail.com` — Administrator / SuperUser
- **Jalwan** — `jalwan.waheed@gmail.com` — Administrator

Both accounts are created and confirmed in Orchard. Passwords are generated and stored in `/root/yayyuverse-admin-credentials.txt`.

## Persistent volumes

- `yayyuverse_pgdata` — PostgreSQL data
- `yayyuverse_cms_app_data` — Orchard `App_Data`
- `yayyuverse_cms_media` — uploaded media (`/app/wwwroot/media`)
- `yayyuverse_cms_keys` — ASP.NET DataProtection keys (`/root/.aspnet/DataProtection-Keys`)
- `yayyuverse_caddy_data`, `yayyuverse_caddy_config` — TLS certs/config

Never run `docker compose -f docker-compose.production.yml down -v` in production — it deletes volumes.

## Server provisioning summary (completed)

1. Installed Docker Engine, Compose v2, BuildKit, `just`, and UFW.
2. Set timezone to `Indian/Maldives`.
3. Created `/opt/yayyuverse` with production Compose/Caddy/Dockerfiles/justfile.
4. Created server-only `.env` and `cms/appsettings.Production.json` with generated secrets.
5. Built images on the VPS and started `postgres`, `cms`, `blog`, `caddy`.
6. Completed Orchard setup with `YayyuBlog` recipe (timezone `Indian/Maldives`, admin `yayyu`).
7. Created Jalwan admin account.
8. Enabled UFW (22/80/443 only), hardened SSH to key-only login, verified a fresh SSH connection.
9. Configured and tested daily backups + cron.

## Deploying changes

Manual deploy from local machine:

```bash
git push origin main
just deploy
# or: ssh hostinger-yayyu 'cd /opt/yayyuverse && just prod-deploy'
```

`just prod-deploy` runs `deploy/deploy.sh` on the server:

1. `git pull --ff-only`
2. `docker compose -f docker-compose.production.yml build`
3. `docker compose -f docker-compose.production.yml up -d --remove-orphans`
4. `docker image prune -f`

> `/opt/yayyuverse` is now a Git checkout tracking `origin/main`; ignored server files (`.env`, `cms/appsettings.Production.json`) are preserved across pulls.

## Useful just recipes

```bash
just --list

# local
just db-up
just db-down
just db-logs
just cms
just blog
just check

# production (run on VPS or via local SSH shortcuts)
just deploy
just backup
just ssh
just prod-logs
just prod-restart
just prod-up
just prod-down
just prod-deploy
just prod-backup
```

## Backups

- Script: `/opt/yayyuverse/deploy/backup.sh`
- Destination: `/var/backups/yayyuverse` (root-only, outside repo)
- Contents: gzipped `pg_dump`, `App_Data` tar.gz, media tar.gz
- Retention: deletes files older than 14 days (`find ... -mtime +14 -delete`)
- Daily cron: `/etc/cron.d/yayyuverse-backup` at `03:00` server time (Maldives), log at `/var/log/yayyuverse-backup.log`

Manual backup:

```bash
ssh hostinger-yayyu '/opt/yayyuverse/deploy/backup.sh'
# or locally
just backup
```

Backups contain `App_Data` and DB data (which include configuration/secrets), so keep backup directory restricted; offsite encrypted backup can be added later.

## Security

- UFW allows only 22/tcp, 80/tcp, 443/tcp, 443/udp
- SSH: `PasswordAuthentication no`, `PermitRootLogin prohibit-password`, key-only login
- PostgreSQL not published to host
- CMS port `5050` bound to `127.0.0.1` only for local admin/debugging; public admin via `admin.yayyu.com`
- No production secrets in Git

## CI/CD (GitHub Actions)

Workflow: `.github/workflows/deploy.yml` runs on push to `main` (or manual dispatch):

1. Checkout + Bun install
2. `npx nuxi typecheck`
3. `bun run build`
4. SSH to VPS with a dedicated GitHub Actions deploy key stored in repo Secrets and run the deploy script

**Required GitHub Environment Secrets** — environment name `production` (Settings → Environments → production, or add to Repository secrets if preferred). The workflow's `deploy` job declares `environment: production`:

| Secret | Value |
| --- | --- |
| `VPS_HOST` | `189.31.81.19` |
| `VPS_USER` | `root` |
| `VPS_SSH_PRIVATE_KEY` | contents of local `~/.ssh/id_ed25519_github_actions` (private key; never commit) |

The matching public key `~/.ssh/id_ed25519_github_actions.pub` is installed on the VPS in `/root/.ssh/authorized_keys` with a forced command that only runs `/opt/yayyuverse/deploy/deploy.sh` (plus forwarding disabled). Server credentials stay in encrypted GitHub secrets; logs/output don't reveal them. The workflow was verified end-to-end with a successful run on `main`.

First-time GitHub setup:

```bash
# local repo already has origin configured
git push -u origin main
# then add the three secrets in GitHub UI (copy private key from cat ~/.ssh/id_ed25519_github_actions)
```

After that, pushing to `main` automatically typechecks/builds and deploys.
