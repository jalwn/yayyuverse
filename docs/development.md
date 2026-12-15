# Development Guide

## Prerequisites

- Node.js 24+ / Bun
- .NET 10 SDK
- Docker with Compose
- Git

## Local setup from scratch

### 1. Configure secrets

```bash
# repository root
cp .env.example .env
# edit .env and set POSTGRES_PASSWORD (etc.)

cp cms/appsettings.Development.example.json cms/appsettings.Development.json
# edit AdminPassword and DatabaseConnectionString with real local values
```

`cms/appsettings.Development.json` is gitignored. Production uses `cms/appsettings.Production.json` (also gitignored, created on the server).

### 2. Start PostgreSQL

```bash
docker compose up -d postgres
docker compose ps
```

### 3. Start Orchard Core CMS

```bash
cd cms
ASPNETCORE_ENVIRONMENT=Development ASPNETCORE_URLS=http://localhost:5050 dotnet run --no-launch-profile
```

Open http://localhost:5050. On first run, complete the setup wizard:

- Database: PostgreSQL with the connection string from `appsettings.Development.json`
- Recipe: **Yayyu Blog** (`YayyuBlog`)
- Timezone: `Indian/Maldives`
- Admin credentials: whatever you set locally

The recipe creates the content types, permissions (`ExecuteGraphQL` on `Anonymous`), taxonomy, site settings, About page, and lorem seed posts.

> AutoSetup configuration exists in appsettings, but the setup wizard + recipe is the reliable local path.

### 4. Start the Nuxt blog

```bash
cd blog
bun install
bun run dev
```

Open http://localhost:3000.

## Everyday commands

A `justfile` wraps frequent commands (`just --list`).

```bash
# CMS
cd cms
ASPNETCORE_ENVIRONMENT=Development ASPNETCORE_URLS=http://localhost:5050 dotnet run --no-launch-profile

# Blog
cd blog
bun run dev

# Verification
cd blog
npx nuxi typecheck
bun run build
```

## Environment variables (`blog/`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `NUXT_CMS_URL` | `http://localhost:5050` | Server-side GraphQL base |
| `NUXT_PUBLIC_CMS_URL` | fallback to `NUXT_CMS_URL` | Browser media base URL |
| `NUXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical sitemap/RSS/robots URL |

## Resetting local CMS data

Use when recipe changes need a clean seed (only for local data):

```bash
# stop CMS process listening on :5050
docker compose down -v
docker compose up -d postgres
rm -rf cms/App_Data
# restart CMS and run setup wizard with YayyuBlog recipe
```

## Verifying GraphQL

```bash
curl -s -X POST http://localhost:5050/api/graphql \
  -H 'Content-Type: application/json' \
  -d '{"query":"{ siteSettings { siteTitle tagline } post { displayText kind showInHomeJournal featured } }"}'
```

Endpoint: `http://localhost:5050/api/graphql`. Public frontend access requires `ExecuteGraphQL` permission on `Anonymous` (granted by the recipe).

## Smoke checks

After frontend changes, verify:

- `/`, `/posts`, `/posts/[slug]`, `/journal`, `/journal/[slug]`, `/tags/[slug]`, `/about`
- `/rss.xml`, `/sitemap.xml`, `/robots.txt`
- Light + dark themes, mobile + desktop, no horizontal overflow
- No hydration warnings or console errors
- `/logo-lab` remains no-index

## Troubleshooting

- **Vue compiler error “No fs option provided to compileScript”**: ensure `typescript` is 5.9.x, not 7.x (TypeScript 7 breaks `@vue/compiler-sfc` imported-type resolution).
- **Port 5050/3000 already in use**: stop the previous process (`lsof -ti:5050`, etc.).
- **Orchard setup loop / no recipe**: check `appsettings.Development.json` was created from the example and `cms/Recipes/yayyu.recipe.json` exists; `DatabaseProvider` value must be `Postgres`.
- **GraphQL 401**: ensure recipe `Roles` step ran or grant `ExecuteGraphQL` to `Anonymous` in Orchard admin.
- **CMS errors**: check `/tmp/yayyu-cms.log` or `cms/App_Data/logs/` (local logs).
