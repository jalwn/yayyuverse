# Spike: Nuxt Content + Nuxt Studio

Status: **spike + production OAuth/publish pilot passed on branch `spike/nuxt-studio`** (pushed to origin). Live `main` / Orchard site untouched.

## Goal

Evaluate whether Nuxt Content + Nuxt Studio gives Yayyu a Notion-like editor and live preview while preserving the current Nuxt design, before deciding between Nuxt Studio, Payload 3, or staying on Orchard Core.

## Decisions already made

- Keep the public frontend on **Nuxt 4**; no conversion to Next.js.
- Stay on the VPS for now; no Cloudflare Pages static migration.
- For the spike, media stays in `/public` (zero config). Production, if we proceed, will use Cloudflare R2 via `@nuxthub/core` blob storage + `studio.media.external = true`.
- Git repo stays `jalwn/yayyuverse` (public); Studio commits to `main` → GitHub Actions rebuilds/deploys.
- After go: Yayyu creates GitHub account and is added as collaborator with Write access; create GitHub OAuth App with callback `https://yayyu.com/__nuxt_studio/auth/github` (local callback `http://localhost:3000/__nuxt_studio/auth/github`); restrict via Studio GitHub moderators env var (verify exact env name: module reads `STUDIO_GITHUB_MODERATORS` in middleware and supports `NUXT_STUDIO_AUTH_GITHUB_MODERATORS` runtime override).
- Production cutover after go: migrate About/SiteSettings, remove Orchard/Postgres containers, update Caddy/CI/backups/docs; Studio route could be `/_studio` or `/admin` (decide; admin subdomain could proxy to Nuxt).

## Implementation on spike branch

Dependencies: `@nuxt/content@3.17.0`, `nuxt-studio@1.8.2`, `better-sqlite3@13.2.0` (required manually by Nuxt Content; native module).

- Branch `spike/nuxt-studio` from `main` (`593ee29`).
- Added `blog/content.config.ts` collections:
  - `posts` page (`posts/*.md`): `kind` Essay/Journal, standard `description` (the blog's excerpt), `featured`, `showInHomeJournal`, `publishedDate` string, `tags` string[], optional `cover`
  - `site` data (`site.yml`): siteTitle, tagline, homeIntro, footerNote
  - `about` page (`about.md`): tagline, focus, location, optional portrait
- Seed content in `blog/content/`: `site.yml` (real), `about.md` (real Malé / Rayaa & Rayyan copy), 8 lorem posts (5 essays + 3 journals) generated from local Orchard GraphQL payload; added a `::callout` test block in `lorem-ipsum-dolor-sit-amet.md`.
- Added `blog/shared/utils/content.ts` mapping Nuxt Content docs → existing types; tags slugified; reading time from AST text; cover string → MediaImage.
- Added optional `body?: unknown` to `PostDetail`/`AboutContent`; render Markdown through `<ContentRenderer :value="..." tag="div" class="prose-article ..." />` in `PostDetailView.vue` and `about.vue`.
- Replaced composables with direct `queryCollection(...)` calls (`usePosts`, `usePost`, `useTags`, `useSite`, `useAbout`) so Studio draft preview works.
- Updated `server/routes/rss.xml.ts` and `sitemap.xml.ts` to `import { queryCollection } from '@nuxt/content/server'`.
- Removed old Orchard BFF routes `blog/server/api/*` and `blog/server/utils/orchard.ts`; removed unused `NUXT_CMS_URL` runtime config.
- Added `blog/app/components/content/Callout.vue` custom MDC component.
- `nuxt.config.ts`: modules `['@nuxt/content', '@nuxtjs/color-mode', 'shadcn-nuxt', 'nuxt-studio']`; `studio.repository = github:jalwn/yayyuverse#main`, `rootDir: 'blog'`, `private: false`; workaround config below.

## Build workaround required (important)

With Nuxt 4.7.1 + `@nuxt/content` 3.17, production build fails in `nuxt:components:imports-alias`:

```
[unimport] failed to find "LazyProseA" imported from "#components"
```

Cause: Nuxt generates a global-components plugin importing lazy `Prose*` components registered globally by `@nuxtjs/mdc`, and the generated import cannot be resolved by unimport during client build. Build passes only after:

1. Hook `components:extend` marks all `Prose*` components `global = false`.
2. `runtimeConfig.public.mdc.components.prose = false`, so `ContentRenderer` renders native HTML tags instead of mapping to `Prose*` components.

Consequences: headings/anchors/paragraphs/blockquotes styled normally; `ProseA` is not used, so Markdown links are native `<a>` (internal links do a full page navigation rather than client-side NuxtLink routing). Revisit/fix before production (e.g., custom `ProseA`/local prose components or upstream fix).

## Content field gotcha: do not name a field `excerpt`

Nuxt Content's Markdown parser reserves `excerpt` (auto-generated from content) and also auto-fills standard `description` from the first paragraph unless frontmatter sets it. Our original custom `excerpt` frontmatter was overwritten/emptied, and Studio showed **Conflict Detected** because the website document did not match the raw GitHub file. Fixed by using standard `description` frontmatter for the blog's excerpt/summary (UI type still exposes `excerpt` mapped from `doc.description`). Avoid custom fields named `excerpt`.

## Verification results

- `cd blog && npx nuxi typecheck` → passes.
- `bun run build` → succeeds; client bundle ~3.55 MB (1.30 MB gzip) with Studio/AI bundled; server build + prerender 3 SQL dump routes; build warns Studio production auth missing.
- Production preview (`node .output/server/index.mjs`) + dev server smoke tests:
  - `/`, `/posts`, `/posts/[essay]`, `/journal`, `/journal/[journal]`, `/tags/notes`, `/about`, `/rss.xml`, `/sitemap.xml`, `/robots.txt` all 200.
  - Mismatched-kind routes (`/posts/[journal-slug]`, `/journal/[essay-slug]`) and unknown tag → 404.
  - Callout custom MDC renders in SSR + preview.
  - Light + dark mode, no horizontal overflow, no app console/page errors.
  - `/_studio` in production build returns 404 without auth providers ("No authentication provider found").
- Studio local dev (opened via floating button bottom-left; direct `/_studio` 404 because dev has no auth provider):
  - Content/Media tabs, Posts folder, per-post frontmatter forms + TipTap Notion-like editor, Site form (Site Title/Tagline/Home Intro/Footer Note), About form (Tagline/Focus/Location/Portrait + body).
  - Live side-by-side preview; editing TipTap body wrote the file immediately (debounced PUT) and preview updated with edit; test token verified then restored.
  - Custom `Callout` recognized in editor as component block (1 prop) and rendered styled in preview.
  - Media upload via Media tab works: wrote test PNG to `public/` root, showed in library with IPX thumbnail; test file removed.
  - Opening About/Site normalized YAML frontmatter formatting (removed quotes, reordered keys) even without content edits; reverted from backup. Watch for incidental diffs/dirty state.
  - Studio lists post titles title-cased (display only).
  - No app page errors in tested flows.

## Production auth/publish pilot (passed)

Spike branch pushed to `origin/spike/nuxt-studio`; repository `private: false` so GitHub OAuth requests `public_repo` (not full `repo`).

Pilot must **not** publish to `main` (workflow deploys only `main`; Studio writes commits to its configured branch). Use runtime env override for the pilot:

```bash
# local production-mode preview
cd blog
bun run build
NUXT_PUBLIC_STUDIO_REPOSITORY_BRANCH=spike/nuxt-studio \
NUXT_PUBLIC_SITE_URL=http://localhost:3000 \
NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID=<oauth-app-client-id> \
NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET=<oauth-app-client-secret> \
NUXT_STUDIO_AUTH_GITHUB_MODERATORS=oldmanscreaming@gmail.com,jalwan.waheed@gmail.com,rayyaibrahim97@gmail.com \
NUXT_STUDIO_AUTH_SESSION_SECRET=<random-long-secret> \
node .output/server/index.mjs
```

GitHub OAuth App settings (created by Jalwan at `https://github.com/settings/applications/new`):
- Homepage URL: `https://yayyu.com` (or `http://localhost:3000` for local pilot)
- Authorization callback URL for local pilot: `http://localhost:3000/__nuxt_studio/auth/github`
- Production callback URL: `https://yayyu.com/__nuxt_studio/auth/github`

OAuth flow notes: Studio uses `/login/oauth/authorize` and `/login/oauth/access_token`; scopes requested are `user:email public_repo` (because repo is public and `private: false`). Moderators are matched against the GitHub account email (`user:email` primary email is fetched if `user.email` is null). Local callback uses port 3000; for the pilot on port 3001, either run on 3000 or register a second callback URL. `studio.auth.sessionSecret` can also be supplied as `NUXT_STUDIO_AUTH_SESSION_SECRET` and **must be at least 32 characters** (otherwise Studio session sealing throws `Password string too short` and `/__nuxt_studio/*` returns 500). Without it Studio derives an MD5 secret from credentials.

Pilot readiness checks already verified against a production build with placeholder OAuth creds:
- `/_studio` → `/__nuxt_studio/auth/github` → GitHub authorize URL with `redirect_uri=http://localhost:3000/__nuxt_studio/auth/github` and `scope=user:email public_repo`.
- `NUXT_PUBLIC_STUDIO_REPOSITORY_BRANCH=spike/nuxt-studio` is applied at runtime (confirmed in built page payload), so pilot publishes stay off `main`.
- With a ≥32-char session secret, unauthenticated `/__nuxt_studio/meta` returns 404 as expected.
- Production OAuth login verified through the real GitHub OAuth App with saved session cookies; Studio opens authenticated with user `jalwn`.
- `studio.repository.rootDir: 'blog'` is required for this monorepo: without it Studio fetches `content/...` at repo root and logs `File not found on GitHub: content/posts/...`. With `rootDir: 'blog'`, GitHub paths resolve to `blog/content/...` and `blog/public/...`.
- **End-to-end publish passed:** edited `lorem-ipsum-dolor-sit-amet.md` in production-mode Studio, clicked Apply formatting (canonical YAML frontmatter), went to Review, entered commit message, clicked Publish. GitHub commit `be991c2` was created on `spike/nuxt-studio` (author `jalwn <oldmanscreaming@gmail.com>`, `Co-authored-by: Nuxt Studio`), touching only `blog/content/posts/lorem-ipsum-dolor-sit-amet.md`; `main` untouched and no deploy triggered. Test edit reverted in `f182fb0`.
- Apply formatting canonicalizes frontmatter (unquotes values, reorders keys); body and `::callout` MDC preserved.
- Local GitHub OAuth session successfully used with GitHub account primary email `oldmanscreaming@gmail.com`; moderators list includes `oldmanscreaming@gmail.com`, `jalwan.waheed@gmail.com`, `rayyaibrahim97@gmail.com`.

## Not yet tested / open risks

- Creating/deleting/renaming documents and media deletion through Studio (production publish of an edit passed).
- Studio dark-mode UI and mobile/narrow-screen experience.
- Studio production bundle size / disabling AI or Studio in production; `$production: { studio: false }` option until auth is configured.
- Payload 3 not browser-tested; current comparison is paper-only vs Nuxt Studio local test.
- `better-sqlite3` native dependency compatibility in production Docker build (needs glibc/prebuilt or build tooling).
- R2 media setup (`@nuxthub/core`, `S3_*`, `NUXT_PUBLIC_STUDIO_MEDIA_PUBLIC_URL`, external media) not configured.

## Recommendation

**GO with Nuxt Studio** — production OAuth login and publish/commit flow are now verified against the real repo on `spike/nuxt-studio`. Core editing, custom MDC components, forms, live preview, local file sync, and publishing all work and fit the Nuxt design. Remaining work before cutover is operational: media storage choice (R2 vs `/public`), Yayyu GitHub collaborator account, production env/Caddy/CI, Prose workaround decision, Docker `better-sqlite3`, and docs cleanup.

## Next steps if go

1. Add production Studio env vars (`NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID`, `NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET`, `NUXT_STUDIO_AUTH_GITHUB_MODERATORS`, 32+ char `NUXT_STUDIO_AUTH_SESSION_SECRET`, `NUXT_PUBLIC_SITE_URL=https://yayyu.com`) to server `.env` and Compose; create production OAuth callback `https://yayyu.com/__nuxt_studio/auth/github`; add Yayyu GitHub account as repo collaborator. Keep `public_repo` scope (`private: false`); switch repository branch back to `main` for cutover.
2. Decide `/_studio` vs `/admin`; keep `admin.yayyu.com` working or redirect.
3. Configure R2 media storage or decide to keep media in `/public` in git (test media upload + publish).
4. Properly fix Prose component rendering (or accept native `<a>` links) and consider disabling Studio AI if unneeded.
5. Update `blog/AGENTS.md`, `docs/architecture.md`, `docs/content-model.md`, repo AGENTS; remove CMS/Postgres from production compose/Caddy/backup/deploy scripts; ensure Docker image handles `better-sqlite3` or build without it if only build-time.
6. Merge spike branch to `main`, deploy, verify production OAuth + publish from `https://yayyu.com`; run real post creation/delete/publish end-to-end.

## Current git state

- Branch `spike/nuxt-studio` pushed to `origin/spike/nuxt-studio`.
- Key commits: `78e7e2f` spike migration, `95b5341` public_repo scope, `98b923b` `rootDir: 'blog'`, `9a03710` standard `description` field; `be991c2` production publish test, `f182fb0` revert of test edit.
- Content files restored to clean pre-pilot state (no test tokens, no `public/studio-test.png`); local ignored `blog/.env.studio-pilot` has pilot OAuth creds (do not commit).
