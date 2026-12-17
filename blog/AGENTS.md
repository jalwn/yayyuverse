# Blog Frontend Agent Guide (`blog/`)

Nuxt 4.7 SSR app using Vue 3, Nuxt Content, Nuxt Studio, NuxtHub Blob (Cloudflare R2), Tailwind CSS v4, shadcn-vue (Reka UI base), `@nuxtjs/color-mode`, and custom SVG brand artwork.

## Structure

| Path | Purpose |
| --- | --- |
| `nuxt.config.ts` | Modules, runtime config, Studio repository, Vite/hook workarounds |
| `content.config.ts` | Nuxt Content collections: `posts`, `site`, `about` |
| `content/` | Editable content: `posts/*.md`, `site.yml`, `about.md` |
| `app/assets/css/tailwind.css` | Tailwind v4 tokens, light/dark palettes, typography/prose styles |
| `app/layouts/default.vue` | Header/main/footer shell + title template |
| `app/pages/` | `index`, `posts/index`, `posts/[slug]`, `journal/index`, `journal/[slug]`, `tags/[slug]`, `about`, `logo-lab` |
| `app/components/` | Editorial components + `ui/` shadcn components + `content/` MDC components (`Callout.vue`) + `logos/` |
| `app/components/DefaultCover.vue` | Deterministic built-in fruit-planet covers for posts without a cover |
| `app/components/AboutPlanet.vue` | Animated orbit illustration with Rayaa/Rayyan pointers |
| `app/composables/` | `useSite`, `usePosts`, `usePost`, `useTags`, `useAbout` (Nuxt Content queries) |
| `app/plugins/studio-media-public-url.client.ts` | Workaround for Nuxt Studio #597 external media public URLs |
| `server/routes/` | `rss.xml`, `sitemap.xml`, `robots.txt` (use `@nuxt/content/server`) |
| `shared/types/blog.ts` | Shared Post/Tag/Site/About TypeScript types |
| `shared/utils/content.ts` | Nuxt Content document → blog types mapping |
| `modules/r2-blob.ts` | Runtime-env NuxtHub S3 blob driver (avoids baking R2 secrets at build) |
| `app/utils/` | `formatPostDate`, `postPath`, `logoGlyphs` |
| `.agents/skills/shadcn-vue` | Official shadcn-vue skill (committed) |

## Data flow

- Pages/composables query Nuxt Content directly via `queryCollection(...)` (also required for Studio live preview).
- Markdown bodies render with `<ContentRenderer :value="..." />`.
- RSS/sitemap server routes use `queryCollection(event, ...)` from `@nuxt/content/server`.
- Studio in production reads/writes `blog/content/` through GitHub commits on `main`; media uploads go directly to Cloudflare R2 via NuxtHub Blob (`hub:blob`), with public URLs under `https://media.yayyu.com/studio/...`.

## Content model rules

- Collections:
  - `posts` (`content/posts/*.md`): `title`, `kind` (`Essay`/`Journal`), standard `description` (the excerpt shown in UI), `featured`, `showInHomeJournal`, `publishedDate` string, `tags` string[], optional `cover`.
  - `site` (`content/site.yml`): `siteTitle`, `tagline`, `homeIntro`, `footerNote`.
  - `about` (`content/about.md`): `title`, `description`, `tagline`, `focus`, `location`, optional `portrait`, Markdown body.
- **Do not use `excerpt` as a custom field:** Nuxt Content reserves/overwrites it. Use `description`; mapping exposes it as `excerpt` on UI types.
- `Post.kind` is normalized to `'essay' | 'journal'`.
- Essay detail: `/posts/[slug]`; Journal detail: `/journal/[slug]`; kind mismatch is a 404.
- `/posts` lists essays only; `/journal` lists all journal entries; `/tags/[slug]` lists both kinds.
- Home rules:
  - Featured: posts with `featured = true`, any kind; fill side slots with newest essays.
  - Latest writing: newest essays not already in Featured.
  - From the journal: journals with `showInHomeJournal = true` not already in Featured; hide section if empty.
  - Topics: counts across all posts.
- Default covers: if content `cover` is absent, cards use `DefaultCover` seeded by `post.id`; article detail hides hero image. Uploaded R2 cover URL overrides everything.

## Configuration & environment

| Variable | Purpose |
| --- | --- |
| `NUXT_PUBLIC_SITE_URL` | Canonical URL for sitemap/RSS/robots (`https://yayyu.com` in production) |
| `NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID` / `_SECRET` | Production GitHub OAuth App |
| `NUXT_STUDIO_AUTH_GITHUB_MODERATORS` | Comma-separated allowed GitHub emails (`oldmanscreaming@gmail.com`, `jalwan.waheed@gmail.com`, `rayyaibrahim97@gmail.com`) |
| `NUXT_STUDIO_AUTH_SESSION_SECRET` | 32+ chars; required in production |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT` | Cloudflare R2 S3 API |
| `NUXT_PUBLIC_STUDIO_MEDIA_PUBLIC_URL` | Public media base (`https://media.yayyu.com`) |

- `studio.repository` in `nuxt.config.ts`: `github:jalwn/yayyuverse#main`, `rootDir: 'blog'`, `private: false` (requests `public_repo` scope).
- Public Studio route is `/_studio`; `admin.yayyu.com` redirects there. In local dev, use the floating button (no OAuth).
- `@nuxthub/core` must stay before `nuxt-studio` in `modules`.

## Known workarounds (do not remove blindly)

1. **Prose build bug:** Nuxt 4.7.1 + Nuxt Content 3.17 fails client build on global `Prose*` components (`LazyProseA` import). `components:extend` marks `Prose*` non-global and `public.mdc.components.prose = false`; MDC renders native HTML (internal links are `<a>`, full reload). Custom MDC components like `Callout` are unaffected.
2. **Runtime R2 credentials:** `@nuxthub/core` 0.10.16 bakes S3 options at build time; `modules/r2-blob.ts` overwrites generated `@nuxthub/blob/blob.mjs` to read `S3_*` env at runtime (filesystem fallback when absent).
3. **Studio external media #597:** `app/plugins/studio-media-public-url.client.ts` wraps Studio’s media list so items carry the full public URL (fixes thumbnails and inserted paths).
4. **Vite deprecation:** `vite:extendConfig` hook migrates Nuxt’s `css.devSourcemap` to `dev.sourcemap.css`.
5. `vite.build.chunkSizeWarningLimit` is `1000` because the lazy Comark/Shiki preview chunk is ~618 kB.
6. `content.experimental.sqliteConnector: 'better-sqlite3'` is required because Docker/CI run `bun run build`; otherwise Nuxt Content picks Bun’s SQLite adapter during the build and the Node runtime fails with a `bun:` import error.

The Nuxt Content `NuxtHub dedected but the database is not enabled` warning is benign; NuxtHub DB is not used and content uses local SQLite.

## Design system rules

- Brand: **Yayyuverse**, eyebrow `Notes by Yayyu`, tagline `A small universe of notes and days.`
- Light palette: warm blush paper (`#F2E8E3` bg, `#FBF6F2` card, `#7F2D49` primary); dark palette: warm plum (`#171114` bg, `#E4A3B5` primary).
- Use semantic tokens (`bg-background`, `text-foreground`, `border-border`, `border-control`, `text-primary`, etc.). Do not hardcode random colors in components.
- Decorative hairlines use `--border`; interactive control borders use `--control` (contrast ≥ 3:1).
- Typography: Newsreader for editorial headings/prose; Geist for UI/meta. Never use Newsreader (or any font) for the Yayyuverse logo — it is custom SVG lettering in `app/components/logos/` and `app/utils/logoGlyphs.ts`.
- Chosen logo direction: `LogosLogoPlayful` (Concept 02, juicy fruit) in header/footer/error; standalone planet artwork `PlanetArt` for hero/fallback; favicon is planet + Y.
- Motion: slow orbits/float; respect `prefers-reduced-motion`; orbit animation pauses on hover where implemented.
- `/logo-lab` is a temporary no-index comparison page; not linked from navigation.

## Commands

```bash
bun install
bun run dev
npx nuxi typecheck
bun run build
```

Note: keep `typescript` at 5.9.x — TypeScript 7 breaks `@vue/compiler-sfc` imported-type resolution in this setup. `better-sqlite3` must be installed for Nuxt Content.

## Before finishing changes

- Run `npx nuxi typecheck` and `bun run build`.
- Check light + dark mode, desktop + mobile, no horizontal overflow, no hydration/console warnings.
- Update `docs/design-system.md`, `docs/content-model.md`, or `docs/architecture.md` when relevant.
