# Decisions

## 2026-12 — Cutover to Nuxt Studio + R2 (current)

- **Nuxt Content + Nuxt Studio** replaced Orchard Core as the CMS. Studio gives a Notion-like TipTap editor, live preview, schema-based frontmatter/site forms, custom MDC component blocks, and GitHub publishing from production.
- **Content is Git-based**: Markdown/YAML in `blog/content/`; Studio publishes commits to `main`; GitHub Actions rebuilds and deploys.
- **Cloudflare R2** stores media (bucket `yayyu-media`) via NuxtHub Blob S3 driver; public URLs use the custom domain `https://media.yayyu.com`. Git stores URLs only, not binary media.
- **Cloudflare DNS** now hosts `yayyu.com` (moved from Porkbun); app A records stay DNS-only so Caddy manages origin TLS; `media.yayyu.com` is proxied to R2.
- **Production editor:** `https://yayyu.com/_studio`; `admin.yayyu.com` redirects there. GitHub OAuth moderators are `oldmanscreaming@gmail.com`, `jalwan.waheed@gmail.com`, `rayyaibrahim97@gmail.com`.
- **Orchard Core / PostgreSQL archived**: source stays in `cms/`, old production volumes/backups are retained for rollback/history but containers are no longer deployed.

### Key workarounds

- Prose components are disabled as global/renderer components to avoid a Nuxt 4.7.1 + Nuxt Content 3.17 build failure (`LazyProseA` unresolved). Styling targets native tags; internal Markdown links are native `<a>`.
- `blog/modules/r2-blob.ts` overrides NuxtHub’s generated blob module so R2 credentials are read at runtime, not baked at build time.
- `blog/app/plugins/studio-media-public-url.client.ts` works around Nuxt Studio #597 (external media losing public URLs).
- Post summaries use standard `description` frontmatter because Nuxt Content reserves/overwrites `excerpt`.

## Content model

- **One `posts` collection with `kind` (`Essay` / `Journal`)** rather than separate collections: shared tags/related/editor experience, simpler maintenance.
- **Separate archive views/routes**: `/posts` = essays, `/journal` = journal entries, kind-specific detail URLs; kind mismatch is 404.
- **Home controls:** `featured` works for both kinds; `showInHomeJournal` is opt-in for the home Journal strip. Featured wins when both are set to avoid duplicates; Journal strip hides when empty.
- **Default covers are frontend design**, not seed media: 5 deterministic built-in fruit-planet SVGs chosen from post ID. Uploaded covers (R2 URLs) override.
- **About portrait fallback is artwork** (`AboutPlanet` with Rayaa/Rayyan moons) until a real portrait is uploaded.
- Seed content is lorem ipsum; About and site settings are real (Yayyuverse copy, Malé, Maldives, Babaa lore).

## Brand & design

- **Chosen logo:** Concept 02 “Playful lowercase” — custom SVG letterforms (not a font), juicy fruit planet, orbit swoosh, two tiny moons (Rayaa & Rayyan). Favicon keeps planet + custom Y.
- **Palette:** warm blush paper light theme + pinkish plum dark theme; dusty rose/berry accents. All text passes WCAG AA and control borders ≥ 3:1.
- **Typography:** Newsreader (editorial) + Geist (UI), fontsource self-hosted.
- **Typography/branding constraint:** never set “Yayyuverse” wordmark in Newsreader or any font; only custom SVG glyphs.
- **Artwork in site design:** fruit planets used for hero, About orbit, default covers, empty/error states; animations respect `prefers-reduced-motion`; orbit illustration pauses on hover.

## Configuration & secrets

- `.env` and `blog/.env.*` are gitignored; `.env.example` is committed with placeholders.
- Production secrets live only in `/opt/yayyuverse/.env` on the VPS (and GitHub Environment secrets for SSH deploy).
- R2 keys are an Object Read & Write token scoped to `yayyu-media`; OAuth scope uses `public_repo` (`repository.private: false`).
- Legacy `cms/appsettings*.json` stay ignored/archived; `cms/wwwroot/media/` is gitignored.
- `blog/.agents/skills/shadcn-vue` + `skills-lock.json` committed so the official shadcn-vue skill travels with the repo.

## Tooling notes (historical)

- Pin `typescript@5.9.x` (TypeScript 7 currently breaks Vue compiler-sfc imported-type resolution).
- `/logo-lab` retained as no-index design sandbox.
- **Superseded:** Orchard Core 3.0.1 headless + PostgreSQL via GraphQL/BFF served production initially; replaced by Nuxt Content + Studio in 2026-12.
