# Next Up / Pending Work

Current production baseline: `main` (see recent git history) running Nuxt Content + Nuxt Studio, Cloudflare R2 media, Cloudflare DNS, VPS `blog` + `caddy`. Bucket list migrated from WordPress; legacy Orchard source/volumes retained for rollback.

## 1. Social media link banner (planned)

Goal: when `https://yayyu.com/` (or its pages) is shared on WhatsApp, Twitter/X, Instagram link previews, etc., show a designed preview card instead of a blank/default card.

Reference behaviour: `oldmanscreaming.com` exposes a static `/og-image.png` (1200×630 PNG) with `og:image`, `og:image:type/width/height`, and `twitter:card=summary_large_image`.

Proposed Yayyu banner (1200×630 PNG, light theme):
- Warm blush paper background (`#F2E8E3`) with subtle radial glow like the homepage hero.
- Top-left: playful Yayyuverse custom wordmark.
- Left/center: eyebrow `NOTES BY YAYYU`; large Newsreader headline “A small universe of notes and days.” with “and days.” in berry italic; small subline “Notes, journals, and whatever catches my eye.”
- Right: standalone fruit planet with orbit ring, Rayaa/Rayyan moons, sparkles (match `PlanetArt`).
- Bottom: thin rule + `yayyu.com`.
- Keep safe margins; light theme primary. Confirm dark variant only if requested.

Implementation notes:
- Generate `blog/public/og-image.png` from actual brand assets/fonts (could render HTML/SVG via Playwright or one-off tool; do not add a runtime dependency for static file).
- Add default social meta tags via runtime `siteUrl`: absolute `og:image`, type/size/alt, `twitter:image`, `summary_large_image` on all pages (currently missing on home/about/list, and post pages only emit `og:image` when a cover exists).
- Post covers should override the default when present, falling back to the site banner (`the-bucket-list` currently has no cover).
- Verify meta tags on `/`, `/posts`, `/about`, `/posts/the-bucket-list`, and test public URL; social platforms cache previews aggressively (use fresh links / sharing debuggers).

## 2. Favicon / app icons (planned)

- Replace current planet-with-Y `public/favicon.svg` with the standalone fruit planet used in home/nav (`PlanetArt`/logo planet): orbit ring + two moons, **no Y**.
- Simplify for small sizes; use a rounded blush square (`#F2E8E3`) background for light/dark tab visibility.
- Generate/update `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180); update `<head>` icon links in `nuxt.config.ts`.
- Keep the header/footer wordmark unchanged.

## 3. Admin / Studio access UX (resolved)

- `admin.yayyu.com` redirects `301 → https://yayyu.com/_studio`; this is intentional and working. After GitHub login, Studio may load with the sidebar collapsed — click the floating Studio button in the bottom-left (documented in `docs/studio-guide.md`).
- No redirect change needed. Optional future polish: auto-open the sidebar after OAuth callback.
- Yayyu still needs her GitHub collaborator account (final step): create/use account whose primary email matches moderator list (`rayyaibrahim97@gmail.com` or add correct email), add with Write access on `jalwn/yayyuverse`, verify login + publish.

## 4. Content cleanup (planned)

- Remove duplicate `description:` key from `blog/content/posts/consectetur-adipiscing-elit.md`.
- Normalize all content files to canonical Comark formatting (Studio Apply formatting or equivalent) so the “Comark formatting available” banner no longer appears; verify dates/fields/posts unchanged and Studio visual editing works.
- Consider whether to add a dedicated editable `home` content collection/form (beyond Site `site.yml` fields) for home-only template copy (eyebrow, aside blurb/CTA, section labels). Seek user confirmation on which home copy should be editable.

## 5. Other pending hardening

- Verify email forwarding/MX after Cloudflare DNS move (MX/SPF records preserved; old `_acme-challenge` TXT records still present and harmless).
- Non-root runtime containers hardening (from earlier): run `blog` and `caddy` as non-root where practical.
- Optional later: per-post dynamic OG banners (title overlay) if desired beyond the static site banner; add Lists content kind/nav if more lists are migrated later.

## Context for resuming after compaction

- Branch: `main`, production live; `spike/nuxt-studio` branch exists for history.
- Production: VPS `/opt/yayyuverse` (`ssh hostinger-yayyu`), Compose `blog` + `caddy`; server `.env` contains Studio OAuth/session + R2 S3 vars; legacy volumes retained.
- R2 bucket `yayyu-media`, public URL `https://media.yayyu.com`; local ignored `blog/.env.r2` has R2 credentials (do not commit).
- GitHub OAuth callback: `https://yayyu.com/__nuxt_studio/auth/github`; moderators `oldmanscreaming@gmail.com`, `jalwan.waheed@gmail.com`, `rayyaibrahim97@gmail.com`.
- Key docs: `docs/studio-guide.md`, `docs/architecture.md`, `docs/content-model.md`, `docs/deployment.md`, `docs/design-system.md`.
