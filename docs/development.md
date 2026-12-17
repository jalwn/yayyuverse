# Development Guide

## Prerequisites

- Node.js 24+ / Bun
- Git
- Optional: Cloudflare R2 credentials for testing external media locally

## Local setup

```bash
cd blog
bun install
bun run dev
```

Open http://localhost:3000. Local Nuxt Studio opens from the floating button in the bottom-left corner; dev mode needs no OAuth and edits files under `blog/content/` directly.

### Optional: test R2 media locally

Create an ignored `blog/.env` (or source your ignored `blog/.env.r2` before starting dev):

```bash
S3_ACCESS_KEY_ID=...
S3_SECRET_ACCESS_KEY=...
S3_BUCKET=yayyu-media
S3_REGION=auto
S3_ENDPOINT=https://<ACCOUNT_ID>.r2.cloudflarestorage.com
NUXT_PUBLIC_STUDIO_MEDIA_PUBLIC_URL=https://media.yayyu.com
```

Without S3 env vars, `@nuxthub/core` metadata still enables Studio external media mode, but `modules/r2-blob.ts` falls back to the local filesystem driver at `.data/blob` so local development works without cloud credentials. `blog/.data` is gitignored.

### Optional: production-mode Studio locally

The pilot env file `blog/.env.studio-pilot` is ignored and contains OAuth settings plus `NUXT_PUBLIC_STUDIO_REPOSITORY_BRANCH=spike/nuxt-studio` for branch-safe testing. Run a built server with `set -a; source .env.studio-pilot; source .env.r2; set +a; node .output/server/index.mjs` and sign in with a moderator GitHub account. Local OAuth callback must be registered as `http://localhost:3000/__nuxt_studio/auth/github`.

## Everyday commands

A `justfile` wraps frequent commands (`just --list`).

```bash
cd blog
bun run dev
npx nuxi typecheck
bun run build
```

## Environment variables (`blog/`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `NUXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical sitemap/RSS/robots URL (`https://yayyu.com` in production) |
| `NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID` / `_SECRET` | — | Production GitHub OAuth App |
| `NUXT_STUDIO_AUTH_GITHUB_MODERATORS` | — | Comma-separated allowed GitHub emails |
| `NUXT_STUDIO_AUTH_SESSION_SECRET` | derived if absent | Studio session sealing; use ≥32 random chars in production |
| `NUXT_PUBLIC_STUDIO_REPOSITORY_BRANCH` | `main` | Runtime branch override for pilot/staging only |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT` | — | R2 S3 API for NuxtHub Blob |
| `NUXT_PUBLIC_STUDIO_MEDIA_PUBLIC_URL` | — | Public media base URL |

## Editing content

Content lives in `blog/content/` (see `docs/content-model.md`):

- `content/posts/*.md` — essays and journals
- `content/site.yml` — site settings
- `content/about.md` — About page

Use Studio locally or edit files directly. Studio can create/rename/delete files; publishing is production-only.

## Smoke checks

After frontend changes, verify:

- `/`, `/posts`, `/posts/[slug]`, `/journal`, `/journal/[slug]`, `/tags/[slug]`, `/about`
- `/rss.xml`, `/sitemap.xml`, `/robots.txt`
- Light + dark themes, mobile + desktop, no horizontal overflow
- No hydration warnings or console errors
- `/logo-lab` remains no-index

## Known warnings/workarounds

- **NuxtHub database warning** (`NuxtHub dedected but the database is not enabled`): expected. Nuxt Content selects a NuxtHub preset when `@nuxthub/core` is installed, but we only use blob storage; Nuxt Content uses local SQLite. NuxtHub DB is not needed.
- **Prose components:** global `Prose*` components fail the Nuxt 4.7.1 build; we render native HTML tags instead (`public.mdc.components.prose = false`). Markdown internal links use native `<a>`.
- **R2 credentials:** `modules/r2-blob.ts` makes the NuxtHub S3 driver read `S3_*` at runtime instead of baking values at build time.
- **Studio external media:** `app/plugins/studio-media-public-url.client.ts` fixes Studio #597 by restoring public URLs on media list items.
- **Comark formatting banner:** Studio 1.8 flags files whose Markdown/YAML differs from Comark’s canonical syntax; click **Apply** once to normalize. Seed content is normalized, so the banner should not appear on existing files. Avoid GFM task-list checkboxes in Studio content (they render as “Input” chips in the visual editor); use bullet lists + `~~strikethrough~~`. See `docs/studio-guide.md`.
- **Social preview/OG assets:** default banner is `public/og-image.png` (1200×630). Page OG/Twitter meta is centralized in `app/composables/useSeo.ts`; set `NUXT_PUBLIC_SITE_URL` so `og:image` resolves to the public URL. Post covers override the static banner.
- **Homepage editing:** Studio edits `content/site.yml` (Site) for tagline/intro/footer and posts for home cards; the rest of the homepage template copy is in code. See `docs/next-up.md` for optional editable Home fields.
- **nuxt-studio production auth warning** in builds without auth env is expected; runtime env vars still work.
- **Docker/Node runtime `bun:` import error:** `content.experimental.sqliteConnector: 'better-sqlite3'` is set in `nuxt.config.ts` so building with Bun does not embed Bun’s SQLite adapter into the Node server bundle.

## Troubleshooting

- **Vue compiler error “No fs option provided to compileScript”**: keep `typescript` at 5.9.x, not 7.x.
- **Port 3000 in use**: stop the previous process (`lsof -ti:3000`).
- **Media uploads in dev fail**: check `S3_*` env vars in your shell/`.env`; without them local filesystem fallback under `.data/blob` is used.
- **Studio shows Conflict Detected**: the raw GitHub file differs from the built content database; rebuild/pull latest `main` and ensure custom fields do not collide with reserved names like `excerpt`.
- **Legacy Orchard Core**: `cms/` and `docker-compose.yml` are archived for rollback only; see `cms/AGENTS.md`.
