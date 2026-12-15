# Yayyuverse — Agent Guide

Yayyuverse is a personal blog for **Yayyu** (“A small universe of notes and days.”). It is a Nuxt 4 SSR frontend backed by Orchard Core 3.0.1 headless CMS and PostgreSQL.

## Read first

- Frontend work: read `blog/AGENTS.md`
- CMS / content / recipe work: read `cms/AGENTS.md`
- Deeper reference: `docs/README.md`

## Repository layout

| Path | Purpose |
| --- | --- |
| `blog/` | Nuxt 4 SSR frontend, Tailwind v4, shadcn-vue, custom SVG logo/artwork |
| `cms/` | Orchard Core 3.0.1 (.NET 10) headless CMS + recipe seed |
| `docker-compose.yml` | PostgreSQL (`postgres:latest`) service |
| `.env.example` | Committed example for PostgreSQL credentials |
| `cms/appsettings*.example.json` | Committed examples for local/production Orchard config |
| `docs/` | Architecture, content model, design system, development, decisions |
| `blog/app/pages/logo-lab.vue` | No-index design sandbox for logo comparison |
| `docker-compose.production.yml`, `deploy/`, `justfile` | Production deployment config and command shortcuts |

## Product context

- Pen name / author: **Yayyu**
- Public policy graduate of the University of Tokyo’s GrasPP
- **Babaa to Rayaa and Rayyan** (the two moons in the About planet artwork)
- Based in **Malé, Maldives**; CMS site timezone is **`Indian/Maldives`**
- Writing is not limited to public policy: notes, journals, and whatever interests her
- Two kinds of content share one `Post` type: `Essay` and `Journal`

## Secrets policy

Never commit real credentials or runtime data.

- Never commit: `.env`, `cms/appsettings.Development.json`, `cms/appsettings.Production.json`, `cms/App_Data/`, `cms/wwwroot/media/`, build outputs.
- `cms/appsettings.json` is structure only with dummy/placeholder values.
- Real local credentials live in ignored `cms/appsettings.Development.json`.
- Real production credentials live in ignored `cms/appsettings.Production.json` on the server.
- Keep `*.example.json` and `.env.example` updated when configuration shape changes.

## Local commands

`justfile` documents common commands (`just --list`, `just cms`, `just blog`, `just check`).

```bash
# from repo root
docker compose up -d postgres

# CMS (http://localhost:5050)
cd cms
ASPNETCORE_ENVIRONMENT=Development ASPNETCORE_URLS=http://localhost:5050 dotnet run --no-launch-profile

# Blog (http://localhost:3000)
cd blog
bun install
bun run dev
```

Verification before claiming work is done:

```bash
cd blog
npx nuxi typecheck
bun run build
```

Also smoke-test `/`, `/posts`, `/journal`, `/about`, `/rss.xml`, `/sitemap.xml` and check browser console/hydration errors when changing frontend code.

## Change workflow

1. Read the relevant `AGENTS.md` and `docs/` pages.
2. For content model changes, update both `cms/Recipes/yayyu.recipe.json` and the running CMS data.
3. Keep content editable in CMS. Do not hardcode Yayyu’s personal copy in components.
4. Update docs when behavior, routes, fields, config, or design conventions change.
5. Verify typecheck, build, and local pages.
6. Never commit unless explicitly asked.
