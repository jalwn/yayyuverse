# Blog Frontend Agent Guide (`blog/`)

Nuxt 4.7 SSR app using Vue 3, Tailwind CSS v4, shadcn-vue (Reka UI base), `@nuxtjs/color-mode`, and custom SVG brand artwork.

## Structure

| Path | Purpose |
| --- | --- |
| `nuxt.config.ts` | Modules, runtime config, favicon/meta defaults |
| `app/assets/css/tailwind.css` | Tailwind v4 tokens, light/dark palettes, typography/prose styles |
| `app/layouts/default.vue` | Header/main/footer shell + title template |
| `app/pages/` | `index`, `posts/index`, `posts/[slug]`, `journal/index`, `journal/[slug]`, `tags/[slug]`, `about`, `logo-lab` |
| `app/components/` | Editorial components + `ui/` shadcn components + `logos/` custom vector logos |
| `app/components/DefaultCover.vue` | Deterministic built-in fruit-planet covers for posts without CMS cover |
| `app/components/AboutPlanet.vue` | Animated orbit illustration with Rayaa/Rayyan pointers |
| `app/composables/` | `useSite`, `usePosts`, `usePost`, `useTags`, `useAbout` |
| `server/api/` | BFF endpoints consumed by composables |
| `server/utils/orchard.ts` | Orchard GraphQL client + normalization/types mapping |
| `server/routes/` | `rss.xml`, `sitemap.xml`, `robots.txt` |
| `shared/types/blog.ts` | Shared Post/Tag/Site/About TypeScript types |
| `app/utils/` | `formatPostDate`, `postPath`, `logoGlyphs` |
| `.agents/skills/shadcn-vue` | Official shadcn-vue skill (committed) |

## Data flow

Pages/composables fetch Nuxt server routes (`/api/posts`, `/api/posts/[slug]`, `/api/tags`, `/api/site`, `/api/about`). Server routes call Orchard GraphQL at `runtimeConfig.cmsUrl` (`/api/graphql`). Browser media URLs use `runtimeConfig.public.cmsUrl`.

- Never call GraphQL directly from client components.
- Keep normalization in `server/utils/orchard.ts`; types in `shared/types/blog.ts`.
- Runtime config env vars: `NUXT_CMS_URL`, `NUXT_PUBLIC_CMS_URL`, `NUXT_PUBLIC_SITE_URL`.

## Content behavior

- `Post.kind` is normalized to `'essay' | 'journal'`.
- Essay detail: `/posts/[slug]`; Journal detail: `/journal/[slug]`; kind mismatch is a 404.
- `/posts` lists essays only; `/journal` lists all journal entries.
- `/tags/[slug]` lists both kinds.
- Home rules:
  - Featured: posts with `featured = true`, any kind; fill side slots with newest essays.
  - Latest writing: newest essays not already in Featured.
  - From the journal: journals with `showInHomeJournal = true` not already in Featured; hide section if empty.
  - Topics: counts across all posts.
- Featured takes priority to avoid duplicate home placement.
- Default covers: if CMS `coverImage` is absent, cards use `DefaultCover` seeded by `post.id`; article detail hides hero image. Uploaded CMS cover overrides everything.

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

Note: keep `typescript` at 5.9.x — TypeScript 7 breaks `@vue/compiler-sfc` imported-type resolution in this setup.

## Before finishing changes

- Run `npx nuxi typecheck` and `bun run build`.
- Check light + dark mode, desktop + mobile, no horizontal overflow, no hydration/console warnings.
- Update `docs/design-system.md`, `docs/content-model.md`, or `docs/architecture.md` when relevant.
