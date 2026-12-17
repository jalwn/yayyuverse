# Design System

## Brand

- **Name:** Yayyuverse
- **Tagline:** A small universe of notes and days.
- **Hero eyebrow:** Notes by Yayyu
- **Home intro:** I'm Yayyu. This is my little corner of the internet for notes, journals, and whatever I'm currently curious about.
- **Lore:** Babaa to Rayaa and Rayyan; the two orbiting moons in the About planet represent them.
- **Location:** Malé, Maldives (site timezone `Indian/Maldives`)
- **Voice:** warm, thoughtful, personal, not limited to public policy; essays + journals + everyday notes.

## Logo

- Chosen direction: **Concept 02 · Playful lowercase** — custom hand-built SVG lowercase letterforms (not a font), chunky rounded strokes, dotted orbit swoosh, juicy fruit planet, two orbiting moons, sparkles.
- Implemented in `blog/app/components/logos/LogoPlayful.vue` using glyph paths from `blog/app/utils/logoGlyphs.ts`.
- Used in header, footer, and error page. Moon orbit animation is CSS-based and disabled for `prefers-reduced-motion`.
- Favicon (`blog/public/favicon.svg`) uses the standalone fruit planet (no Y) with orbit + two moons on a rounded blush square (`#F2E8E3`). Raster companions: `favicon.ico` (16/32/48), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180), linked in `nuxt.config.ts`.
- Standalone fruit planet artwork (`PlanetArt.vue`) repeats the header planet for hero/fallback use without the Y.
- **Social share banner:** static `blog/public/og-image.png` (1200×630, light theme) combining the playful wordmark, `NOTES BY YAYYU` eyebrow, Newsreader headline “A small universe of notes and days.” (berry italic “and days.”), subline, fruit planet with orbit/moons/sparkles, bottom rule with `yayyu.com` and “Essays · Journals · Notes”. Used as default `og:image`/`twitter:image` across pages via `app/composables/useSeo.ts`; post covers override it when present.
- `/logo-lab` preserves the exploration concepts and light/dark/scale/animation for reference (noindex).

## Color tokens

Tokens live in `blog/app/assets/css/tailwind.css` and map to shadcn semantic variables.

### Light

| Token | Value | Purpose |
| --- | --- | --- |
| `--background` | `#F2E8E3` | Warm blush paper |
| `--foreground` | `#2A1E24` | Deep plum ink |
| `--card` / `--popover` | `#FBF6F2` | Soft off-white surface |
| `--primary` | `#7F2D49` | Berry |
| `--primary-foreground` | `#FFF8F4` | Cream on berry |
| `--secondary` | `#E9D9D2` | Blush surface |
| `--secondary-foreground` | `#37262F` | Dark text on blush |
| `--muted` | `#EDE0DA` | Muted surface |
| `--muted-foreground` | `#6A5660` | Secondary text |
| `--accent` | `#E5D2CB` | Accent surface |
| `--accent-foreground` | `#37262F` | Text on accent |
| `--border` | `#D8C5BD` | Decorative hairlines |
| `--control` / `--input` | `#9B7582` | Interactive control borders (≥3:1) |
| `--ring` | `#7F2D49` | Focus ring |

### Dark

| Token | Value | Purpose |
| --- | --- | --- |
| `--background` | `#171114` | Warm near-black plum |
| `--foreground` | `#F4ECEA` | Warm cream ink |
| `--card` / `--popover` | `#21181C` | Lifted plum surface |
| `--primary` | `#E4A3B5` | Lighter dusty rose |
| `--primary-foreground` | `#2B141D` | Deep plum on primary |
| `--secondary` | `#2C2026` | Secondary surface |
| `--muted` | `#2A1F24` | Muted surface |
| `--muted-foreground` | `#B9A6AC` | Secondary text |
| `--accent` | `#3A2731` | Accent surface |
| `--border` | `#3A2A32` | Decorative hairlines |
| `--control` / `--input` | `#7A5F6C` | Interactive control borders (≥3:1) |
| `--ring` | `#E4A3B5` | Focus ring |

### Contrast audit

All text pairs pass WCAG AA (4.5:1) and control borders pass non-text 3:1:

- Light: foreground/bg 13.31, muted/bg 5.60, primary/bg 7.34, primary-fg/primary 8.42, muted/secondary 4.92, control border/bg 3.31
- Dark: foreground/bg 16.00, muted/bg 8.09, primary/bg 9.06, primary-fg/primary 8.36, control border/bg 3.27

Use `--border` for decorative hairlines and `--control` for buttons/pills/inputs.

## Typography

- **Newsreader Variable** (`font-heading`, `font-serif`, `font-display`): editorial headlines, deks, article prose.
- **Geist Variable** (`font-sans`): navigation, metadata, labels, buttons, uppercase eyebrows.
- Article body: ~1.075–1.15rem, line-height 1.85, column max-width ~42rem; `prose-article` styles in `tailwind.css`.
- Logo is custom SVG lettering — never set in Newsreader or any font file.

## Layout & editorial patterns

- Max content width `max-w-6xl` with responsive horizontal padding.
- Home: editorial hero with headline-aligned animated fruit planet, rule dividers, Featured lead + side stories, 3-column latest essays, opt-in Journal section, topics grid.
- Cards: image/cover top, uppercase tag/kind labels, serif title, serif excerpt, hairline meta row + “Read” arrow.
- Journal cards: border-top, “JOURNAL” eyebrow, date, title, excerpt, tags, Read entry link; compact variant on `/journal`.
- Article detail: centered max-w-4xl header, tags/kind, serif headline, optional excerpt, meta rule, optional cover, prose body, tags + back link, related cards (same kind preferred).
- About: sticky portrait/art column + bio column; fallback `AboutPlanet` has orbiting moons with upright `RAYAA` / `RAYYAN` pills and dotted pointers that travel with them (46s orbit, pause on hover, reduced-motion static).

## Components

- **shadcn-vue primitives** (`app/components/ui/`): Button, Badge, Card, Separator, Sheet, Skeleton, Pagination, Breadcrumb, AspectRatio, Avatar, DropdownMenu, Tooltip.
- **Custom editorial components:** `SiteHeader`, `SiteFooter`, `FeaturedStory`, `PostCard`, `PostCardCompact`, `JournalCard`, `PostMeta`, `TagList`, `SectionHeading`, `BlogPagination`, `EmptyState`, `PostDetailView`, `DefaultCover`, `PlanetArt`, `AboutPlanet`.
- **MDC content component:** `components/content/Callout.vue` (optional callout block in Markdown via `::callout`).
- **Logo components:** `logos/LogoPlayful`, `logos/LogoOrbit`, `logos/LogoBadge`, `logos/LogoMonogram` (lab/reference).

## Artwork & motion

- Fruit-planet illustrations live in the site design, not as seed post covers:
  - Hero: standalone `PlanetArt` aligned with the headline row (hidden on very small screens)
  - About fallback: `AboutPlanet` with labeled moons
  - Default post covers: `DefaultCover` 5 deterministic SVG variants
  - Empty states: `PlanetArt`
- Header logo moons orbit slowly; hero planet floats/gently orbits; About moons orbit with pointers. All motion respects `prefers-reduced-motion`; About pauses on hover.
- Avoid pure white backgrounds; avoid em dash punctuation in site copy (prefer periods/commas).
