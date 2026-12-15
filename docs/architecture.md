# Architecture

## Overview

```text
Browser
  │  HTTPS / SSR HTML
  ▼
Nuxt 4 SSR app (blog/)
  │  server/api/* BFF routes
  │  server/utils/orchard.ts
  ▼
Orchard Core 3.0.1 CMS (cms/)
  │  POST /api/graphql
  ▼
PostgreSQL (docker-compose.yml)
```

- **`blog/`** renders SSR pages and proxies content through Nuxt server routes so the browser never talks directly to GraphQL.
- **`cms/`** is a headless Orchard Core instance. Content is created/edited in the Orchard admin; the public site reads published content through GraphQL.
- **PostgreSQL** stores Orchard content, settings, users, and indexes.

## Frontend data flow

| Public route | Nuxt page | Server route / data |
| --- | --- | --- |
| `/` | `app/pages/index.vue` | `/api/posts`, `/api/tags`, `/api/site` |
| `/posts` | `app/pages/posts/index.vue` | `/api/posts`, `/api/tags` (client-side tag filter + pagination) |
| `/posts/[slug]` | `app/pages/posts/[slug].vue` | `/api/posts/[slug]` (must be `kind = essay`) |
| `/journal` | `app/pages/journal/index.vue` | `/api/posts` (filters `kind = journal`) |
| `/journal/[slug]` | `app/pages/journal/[slug].vue` | `/api/posts/[slug]` (must be `kind = journal`) |
| `/tags/[slug]` | `app/pages/tags/[slug].vue` | `/api/posts`, `/api/tags` |
| `/about` | `app/pages/about.vue` | `/api/about`, `/api/site` |
| `/rss.xml` | — | `server/routes/rss.xml.ts` |
| `/sitemap.xml` | — | `server/routes/sitemap.xml.ts` |
| `/robots.txt` | — | `server/routes/robots.txt.ts` |
| `/logo-lab` | `app/pages/logo-lab.vue` | noindex design sandbox |

Composables (`usePosts`, `usePost`, `useTags`, `useSite`, `useAbout`) wrap `useAsyncData` + `$fetch` to BFF endpoints. Types live in `shared/types/blog.ts`.

## Orchard Core GraphQL

- Endpoint: `{cmsUrl}/api/graphql`
- Server helper: `blog/server/utils/orchard.ts`
- Authentication: public read access requires `ExecuteGraphQL` on the `Anonymous` role. The recipe grants `ViewContent` + `ExecuteGraphQL` to `Anonymous` and `Authenticated`.
- The helper normalizes Orchard data:
  - `Kind` (`Essay` / `Journal`) → `'essay' | 'journal'`
  - `ShowInHomeJournal` → boolean
  - `path` → last URL segment as `slug`
  - Media URLs → absolute URLs using `public.cmsUrl`
  - Reading time computed from markdown word count
  - Related posts: same kind, preferring shared tags
- Errors produce 502/503/404 responses; pages throw fatal errors to render the custom error page.

## Content selection rules

- **Featured:** all posts with `Featured = true` (essays or journals), newest first. Lead = first; side slots = next featured posts, filled with newest essays if needed.
- **Latest writing:** newest essays not already in Featured.
- **From the journal:** journal entries with `ShowInHomeJournal = true`, excluding any already in Featured; hidden when empty.
- **Topics:** tag counts across all published posts; links to `/tags/[slug]`.
- Detail URLs follow kind (`/posts/[slug]`, `/journal/[slug]`); kind mismatches return 404.

## Media and default covers

- Uploaded media is served by Orchard at `{public.cmsUrl}/media/...`.
- If a post has no `CoverImage`, cards render `DefaultCover`, a built-in SVG fruit-planet illustration selected deterministically from the post ID (5 variants). Uploaded covers override it.
- Article detail pages omit the hero figure when no cover exists.
- About falls back to the animated `AboutPlanet` orbit illustration with Rayaa/Rayyan labels when no portrait is uploaded.
- Runtime uploads under `cms/wwwroot/media/` are not committed.

## SEO / feeds

- Page titles/descriptions via `useSeoMeta`; title template comes from `SiteSettings.siteTitle`.
- `sitemap.xml` includes home, posts, journal, about, essays, journal entries, and tags.
- `rss.xml` includes all posts with kind-appropriate links.
- `robots.txt` uses `NUXT_PUBLIC_SITE_URL`.

## Runtime configuration (`blog/`)

| Variable | Default | Used for |
| --- | --- | --- |
| `NUXT_CMS_URL` | `http://localhost:5050` | Server-side GraphQL base URL |
| `NUXT_PUBLIC_CMS_URL` | falls back to `NUXT_CMS_URL`, then localhost | Media URLs rendered in browser |
| `NUXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical URLs for sitemap/RSS/robots |

## Configuration (`cms/`)

- `appsettings.json`: committed structure with dummy credentials only.
- `appsettings.Development.json`: ignored; local real credentials.
- `appsettings.Production.json`: ignored; production credentials on server.
- `Recipes/yayyu.recipe.json`: `YayyuBlog` setup recipe (features, roles, content definitions, taxonomy, seed content).
- Timezone: `Indian/Maldives`; location: Malé, Maldives.
