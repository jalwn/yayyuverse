# Yayyuverse — Agent Guide

Yayyuverse is a personal blog for **Yayyu** (“A small universe of notes and days.”). It is a Nuxt 4 SSR frontend backed by Nuxt Content, with Yayyu editing content through Nuxt Studio in production and media stored in Cloudflare R2.

## Read first

- Frontend / content work: read `blog/AGENTS.md`
- Deeper reference: `docs/README.md`
- `cms/` is archived Orchard Core source retained only for rollback/history; do not add new features there.

## Repository layout

| Path | Purpose |
| --- | --- |
| `blog/` | Nuxt 4 SSR app, Nuxt Content files, Nuxt Studio, Tailwind v4, shadcn-vue, custom SVG artwork |
| `blog/content/` | Editable content: posts (`posts/*.md`), `site.yml`, `about.md` |
| `cms/` | Legacy Orchard Core 3.0.1 source (archived, not deployed) |
| `docker-compose.yml` | Legacy local PostgreSQL service for archived Orchard Core |
| `.env.example` | Committed example for Studio OAuth, R2 media, and legacy PostgreSQL vars |
| `docs/` | Architecture, content model, design system, development, decisions, deployment, Studio spike notes |
| `blog/app/pages/logo-lab.vue` | No-index design sandbox for logo comparison |
| `docker-compose.production.yml`, `deploy/`, `justfile` | Production deployment config and command shortcuts |

## Product context

- Pen name / author: **Yayyu**
- Public policy graduate of the University of Tokyo’s GrasPP
- **Babaa to Rayaa and Rayyan** (the two moons in the About planet artwork)
- Based in **Malé, Maldives**; site timezone is **`Indian/Maldives`**
- Writing is not limited to public policy: notes, journals, and whatever interests her
- Two kinds of content share one post collection: `Essay` and `Journal`

## Secrets policy

Never commit real credentials or runtime data.

- Never commit: `.env`, `blog/.env`, `blog/.env.*`, `cms/appsettings.Development.json`, `cms/appsettings.Production.json`, `cms/App_Data/`, `cms/wwwroot/media/`, build outputs.
- `cms/appsettings.json` is structure only with dummy/placeholder values.
- Local Studio/R2 secrets live in ignored files such as `blog/.env.r2` and `blog/.env.studio-pilot` (or shell env).
- Production secrets live only in `/opt/yayyuverse/.env` on the server (and GitHub Environment secrets for deployment SSH).
- Keep `.env.example` updated when configuration shape changes.

## Local commands

`justfile` documents common commands (`just --list`, `just blog`, `just check`).

```bash
# Blog (http://localhost:3000)
cd blog
bun install
bun run dev
```

Local Nuxt Studio opens from the floating button in the bottom-left corner (dev mode needs no OAuth). R2 is optional locally; without S3 env vars the app falls back to local `.data/blob`.

Verification before claiming work is done:

```bash
cd blog
npx nuxi typecheck
bun run build
```

Also smoke-test `/`, `/posts`, `/journal`, `/about`, `/rss.xml`, `/sitemap.xml` and check browser console/hydration errors when changing frontend code.

## Change workflow

1. Read the relevant `AGENTS.md` and `docs/` pages.
2. Keep content editable in `blog/content/` (or via Studio). Do not hardcode Yayyu’s personal copy in components.
3. Remember Nuxt Content reserves `excerpt`; use standard `description` frontmatter for post summaries.
4. Update docs when behavior, routes, fields, config, or design conventions change.
5. Verify typecheck, build, and local pages.
6. Never commit unless explicitly asked.
