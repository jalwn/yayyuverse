# Decisions

## 2026-12 — Stack

- **Nuxt 4 SSR** for SEO-friendly rendering and server-side CMS proxying.
- **Orchard Core 3.0.1 headless** via GraphQL instead of REST/Content API for flexible typed queries.
- **PostgreSQL (`postgres:latest`)** via Docker Compose for local dev and production parity.
- Nuxt server routes act as a BFF: browser never calls GraphQL directly; prevents CORS issues and accidental credential exposure.

## Content model

- **One `Post` content type with `Kind` (`Essay` / `Journal`)** rather than separate content types: shared tags/related/editor experience, lighter recipe, simpler maintenance.
- **Separate archive views/routes**: `/posts` = essays, `/journal` = journal entries, kind-specific detail URLs.
- **Home controls:** `Featured` works for both kinds; `ShowInHomeJournal` is an opt-in for the home Journal strip. Featured wins when both are ticked to avoid duplicates; Journal strip hides when empty.
- **Default covers are frontend design**, not CMS seed media: 5 deterministic built-in fruit-planet SVGs chosen from post ID. Uploaded CMS Cover Image overrides.
- **About portrait fallback is artwork** (`AboutPlanet` with Rayaa/Rayyan moons) until a real portrait is uploaded.
- Seed content is lorem ipsum; About and SiteSettings are real (Yayyuverse copy, Malé, Maldives, Babaa lore).

## Brand & design

- **Chosen logo:** Concept 02 “Playful lowercase” — custom SVG letterforms (not a font), juicy fruit planet, orbit swoosh, two tiny moons (Rayaa & Rayyan). Favicon keeps planet + custom Y.
- **Palette:** warm blush paper light theme + pinkish plum dark theme; dusty rose/berry accents. All text passes WCAG AA and control borders ≥ 3:1.
- **Typography:** Newsreader (editorial) + Geist (UI), fontsource self-hosted.
- **Typography/branding constraint:** never set “Yayyuverse” wordmark in Newsreader or any font; only custom SVG glyphs.
- **Artwork in site design:** fruit planets used for hero, About orbit, default covers, empty/error states; animations respect `prefers-reduced-motion`; orbit illustration pauses on hover.

## Configuration & secrets

- `cms/appsettings.json` committed as structure with dummy placeholders.
- Real credentials live only in ignored `cms/appsettings.Development.json` and `cms/appsettings.Production.json`.
- `.env` gitignored; `.env.example` committed.
- `cms/wwwroot/media/` runtime uploads gitignored.
- `blog/.agents/skills/shadcn-vue` + `skills-lock.json` committed so the official shadcn-vue skill travels with the repo.

## Tooling notes

- Pin `typescript@5.9.x` (TypeScript 7 currently breaks Vue compiler-sfc imported-type resolution).
- Local CMS setup uses the Orchard setup wizard + `YayyuBlog` recipe; AutoSetup config is present but wizard is the reliable local path.
- `/logo-lab` retained as no-index design sandbox.
