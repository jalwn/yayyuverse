# Architecture

## Overview

```text
Browser
  │  HTTPS / SSR HTML
  ▼
Caddy (deploy/Caddyfile)
  ▼
Nuxt 4 SSR app (blog/)
  ├── Nuxt Content (content stored in blog/content, SQLite built at build time)
  ├── Nuxt Studio (/_studio, production editor)
  │     ├── GitHub OAuth (moderators allowlist)
  │     └── commits content changes to main → GitHub Actions → deploy
  └── NuxtHub Blob → Cloudflare R2 (yayyu-media)
                        └── https://media.yayyu.com

GitHub (main) ──► GitHub Actions ──► SSH deploy to VPS (/opt/yayyuverse)
```

- **`blog/`** renders SSR pages and queries Nuxt Content directly via `queryCollection(...)`. There is no separate CMS server or BFF API.
- **Content** is plain Markdown/YAML under `blog/content/`: `posts/*.md`, `site.yml`, `about.md`.
- **Nuxt Studio** edits content in production at `https://yayyu.com/_studio`. Saving in Studio commits to `main` via the GitHub API; GitHub Actions rebuilds and deploys.
- **Media** uploads from Studio go directly to Cloudflare R2 (`studio/` prefix) and are served from `https://media.yayyu.com`; Git commits contain only URLs.
- **Orchard Core / PostgreSQL** (`cms/`, legacy Compose) is archived and not deployed. Volumes remain on the server only for rollback.

## Frontend data flow

| Public route | Page | Data source |
| --- | --- | --- |
| `/` | `app/pages/index.vue` | `usePosts`, `useTags`, `useSite` → `queryCollection('posts'/'site')` |
| `/posts` | `app/pages/posts/index.vue` | `usePosts`, `useTags` (client-side tag filter + pagination) |
| `/posts/[slug]` | `app/pages/posts/[slug].vue` | `usePost` (must be `kind = essay`) |
| `/journal` | `app/pages/journal/index.vue` | `usePosts` (filters journal entries) |
| `/journal/[slug]` | `app/pages/journal/[slug].vue` | `usePost` (must be `kind = journal`) |
| `/tags/[slug]` | `app/pages/tags/[slug].vue` | `usePosts`, `useTags` |
| `/about` | `app/pages/about.vue` | `useAbout`, `useSite` |
| `/rss.xml` | — | `server/routes/rss.xml.ts` (`@nuxt/content/server`) |
| `/sitemap.xml` | — | `server/routes/sitemap.xml.ts` (`@nuxt/content/server`) |
| `/robots.txt` | — | `server/routes/robots.txt.ts` |
| `/_studio` | Nuxt Studio | Server auth/media routes + client app |
| `/logo-lab` | `app/pages/logo-lab.vue` | noindex design sandbox |

Composables (`usePosts`, `usePost`, `useTags`, `useSite`, `useAbout`) wrap `useAsyncData` + `queryCollection`. `shared/utils/content.ts` maps Nuxt Content documents to shared blog types; `shared/types/blog.ts` holds the types. Markdown bodies render via `<ContentRenderer :value="..." />` in `PostDetailView.vue` and `about.vue`.

## Content collections

Defined in `blog/content.config.ts`:

- `posts` (`content/posts/*.md`): `title`, `kind` (`Essay`/`Journal`), standard `description` (used as excerpt/summary), `featured`, optional `featuredOrder` (integer pin order for Featured), `showInHomeJournal`, `publishedDate` (string), `tags` (`string[]`), optional `cover`, optional `sourceLabel`/`sourceUrl` attribution.
- `site` (`content/site.yml`): `siteTitle`, `tagline`, `homeIntro`, `footerNote`.
- `about` (`content/about.md`): `title`, `description`, `tagline`, `focus`, `location`, optional `portrait`, Markdown body.

**Important:** `excerpt` is reserved by the Nuxt Content/MDC parser and is overwritten/emptied; use standard `description` frontmatter for summaries. The UI type still exposes `excerpt`, mapped from `doc.description`.

## Content selection rules

- **Featured:** all posts with `featured = true` (essays or journals), sorted by `featuredOrder` ascending (unset last), then newest first. Lead = first; side slots = next featured posts in that order, filled with newest essays if needed.
- **Latest writing:** newest essays not already in Featured.
- **From the journal:** journal entries with `showInHomeJournal = true`, excluding any already in Featured; hidden when empty.
- **Topics:** tag counts across all posts; links to `/tags/[slug]`.
- Detail URLs follow kind (`/posts/[slug]`, `/journal/[slug]`); kind mismatches return 404.

## Media, covers, and R2

- Studio external media uses NuxtHub Blob (`hub: { blob: true }`) with the S3 driver against Cloudflare R2 bucket `yayyu-media` (region `auto`).
- Uploaded files live under the `studio/` prefix in R2 and are served from `https://media.yayyu.com/studio/...` (`NUXT_PUBLIC_STUDIO_MEDIA_PUBLIC_URL`).
- If a post has no `cover`, cards use `DefaultCover` (5 deterministic built-in fruit-planet SVGs seeded from post ID) and detail pages omit the hero figure. Uploaded covers override this.
- About falls back to the animated `AboutPlanet` orbit illustration with Rayaa/Rayyan labels when no portrait is provided.

## SEO / feeds

- Page titles/descriptions via `useSeoMeta`; title template comes from `site.yml` `siteTitle`.
- Social metadata via `app/composables/useSeo.ts` (`useSocialMeta`): default `og:image` is `{siteUrl}/og-image.png` (1200×630 PNG in `blog/public/`, type/width/height/alt) with `twitter:card=summary_large_image`; post/journal covers override it when set, otherwise the site banner is used. Pages set `og:type` (`website`, `article`, `profile`).
- Icon metadata in `nuxt.config.ts`: `favicon.svg` (planet-only), `favicon.ico`, 16/32 PNGs, and `apple-touch-icon.png`.
- `sitemap.xml` includes home, posts, journal, about, essays, journals, and tags.
- `rss.xml` includes all posts with kind-appropriate links.
- `robots.txt` uses `NUXT_PUBLIC_SITE_URL`.

## Runtime configuration (`blog/`)

| Variable | Default | Used for |
| --- | --- | --- |
| `NUXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical URLs for sitemap/RSS/robots |
| `NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID` / `_SECRET` | — | Production GitHub OAuth App |
| `NUXT_STUDIO_AUTH_GITHUB_MODERATORS` | — | Comma-separated allowed GitHub emails |
| `NUXT_STUDIO_AUTH_SESSION_SECRET` | derived from credentials if absent | Studio session cookie sealing; must be ≥32 chars in production |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT` | — / `.data/blob` fallback | R2 S3 API for NuxtHub Blob |
| `NUXT_PUBLIC_STUDIO_MEDIA_PUBLIC_URL` | — | Public media base (`https://media.yayyu.com`) |

Studio repository (`nuxt.config.ts`): `github:jalwn/yayyuverse`, branch `main`, `rootDir: 'blog'`, `private: false` (OAuth scope `public_repo`). Auth callback: `https://yayyu.com/__nuxt_studio/auth/github`.

## Build/upstream workarounds

1. **Prose components (Nuxt 4.7.1 + Nuxt Content 3.17):** global `Prose*` components break client build (`LazyProseA` unresolved). `components:extend` marks them non-global and `public.mdc.components.prose = false`; Markdown renders native HTML tags (internal links are `<a>`, full-page navigation). Custom MDC components (e.g. `Callout`) still work.
2. **NuxtHub runtime blob credentials:** `@nuxthub/core` 0.10.16 bakes S3 options at build time. `blog/modules/r2-blob.ts` overwrites generated `@nuxthub/blob/blob.mjs` to read `S3_*` env at runtime (with filesystem fallback when env is absent, e.g. CI prerender). Keeps secrets out of build artifacts.
3. **Nuxt Studio #597:** external media list items lose their public URL (broken thumbnails, relative paths). `app/plugins/studio-media-public-url.client.ts` wraps `window.useStudioHost().media.list` to set each item's `path` to `{publicUrl}/{prefix}/{fsPath}`.
4. **Vite warning:** `vite:extendConfig` migrates Nuxt’s deprecated `css.devSourcemap` to `dev.sourcemap.css`.
5. **Chunk warning:** `vite.build.chunkSizeWarningLimit = 1000` because the lazy Comark/Shiki preview chunk is ~618 kB; Studio assets load separately from `/_studio-app/`.
6. **SQLite connector:** `content.experimental.sqliteConnector: 'better-sqlite3'` forces the Node-compatible SQLite adapter even though CI/Docker invoke `bun run build`; without it Nuxt Content embeds Bun’s `bun:sqlite` adapter and the Node 24 runtime image fails.

Nuxt Content logs `NuxtHub dedected but the database is not enabled` because `@nuxthub/core` is installed for blob storage only; Nuxt Content uses its local SQLite database and NuxtHub DB is intentionally not enabled.

## Legacy Orchard Core (archived)

`cms/` and `docker-compose.yml` retain the old Orchard Core 3.0.1 + PostgreSQL setup for rollback/history only. Production no longer runs `cms` or `postgres`; old volumes and backups are kept until the new setup is proven.
