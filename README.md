# Yayyuverse

Personal blog for **Yayyu** — “A small universe of notes and days.” Built with Nuxt 4 (SSR) + Orchard Core 3.0.1 headless CMS + PostgreSQL.

## Docs

- [docs/README.md](docs/README.md) — documentation index
- [docs/architecture.md](docs/architecture.md) — system and data flow
- [docs/content-model.md](docs/content-model.md) — CMS fields and authoring guide
- [docs/design-system.md](docs/design-system.md) — brand, tokens, components, logo, artwork
- [docs/development.md](docs/development.md) — local setup and troubleshooting
- [docs/decisions.md](docs/decisions.md) — key decisions
- [docs/deployment.md](docs/deployment.md) — production VPS, backups, CI/CD

## Quick start

```bash
# 1. Local secrets (gitignored)
cp .env.example .env
cp cms/appsettings.Development.example.json cms/appsettings.Development.json
# edit .env and cms/appsettings.Development.json with real local credentials

# 2. PostgreSQL
docker compose up -d postgres

# 3. Orchard Core CMS — http://localhost:5050
cd cms
ASPNETCORE_ENVIRONMENT=Development ASPNETCORE_URLS=http://localhost:5050 dotnet run --no-launch-profile

# 4. Nuxt blog — http://localhost:3000
cd blog
bun install
bun run dev
```

On first CMS launch, complete the Orchard setup wizard with the PostgreSQL connection string and the **Yayyu Blog** (`YayyuBlog`) recipe. Local admin credentials are whatever you put in `cms/appsettings.Development.json`.

Never commit `.env`, `cms/appsettings.Development.json`, `cms/appsettings.Production.json`, or `cms/App_Data/`. Committed `appsettings.json` contains dummy structure only.

## Verification

```bash
cd blog
npx nuxi typecheck
bun run build
```

## Common commands (`just`)

```bash
just --list
just db-up      # local postgres
just cms        # local Orchard CMS
just blog       # local Nuxt dev
just check      # typecheck + production build
just deploy     # SSH deploy from local machine
just backup     # run backup on VPS
```
