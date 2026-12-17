# Next Up / Pending Work

Current production baseline: `main` running Nuxt Content + Nuxt Studio, Cloudflare R2 media, Cloudflare DNS, VPS `blog` + `caddy`. Bucket list migrated from WordPress; legacy Orchard source/volumes retained for rollback.

## Recently completed

- **Social share banner:** `blog/public/og-image.png` (1200×630 PNG, light blush) with playful wordmark, `NOTES BY YAYYU` eyebrow, “A small universe of notes and days.” headline (berry italic “and days.”), fruit planet with orbit/moons, `yayyu.com`.
- **Default social metadata:** `blog/app/composables/useSeo.ts` (`useSiteUrl`, `useSiteOgImage`, `useSocialMeta`); every page emits absolute `og:image` (`{siteUrl}/og-image.png`), `og:image:type/width/height/alt`, `twitter:card=summary_large_image`, `twitter:image`/`twitter:image:alt`. Post covers override the default; post/journal pages use `og:type=article`, About uses `profile`, lists/home use `website`.
- **Planet-only favicon/app icons:** `blog/public/favicon.svg` (no Y; orbit + two moons on rounded blush square), `favicon.ico` (16/32/48), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180); icon links updated in `nuxt.config.ts`.
- **Content cleanup:** removed duplicate `description` from `content/posts/consectetur-adipiscing-elit.md`; normalized `about.md`, `site.yml`, and all `posts/*.md` to canonical Comark formatting (verified parse/render idempotent; duplicate nested-list blank line removed in bucket list; rendering verified).
- **Admin redirect:** `admin.yayyu.com` → `https://yayyu.com/_studio` (301) confirmed intentional/working; after login click the floating Studio button bottom-left if sidebar is collapsed. Optional only: auto-open sidebar after OAuth.

## Remaining

### 1. Final Studio access for Yayyu (high)

- Yayyu still needs her GitHub collaborator account: create/use an account whose primary email matches the moderator list (`rayyaibrahim97@gmail.com` or add the correct email), add with **Write** access on `jalwn/yayyuverse`, verify login + publish via `https://yayyu.com/_studio`.

### 2. Optional editable Home fields (needs decision)

- Homepage hero headline/intro/footer live in `content/site.yml` (Site). Template-only copy (eyebrow, aside blurb/CTA, section labels) remains in `index.vue`.
- If wanted, add a dedicated `home` data collection/file (or extra `site.yml` fields) and wire those into `index.vue`; layout/design stays in code. Confirm which copy Yayyu wants editable.

### 3. Other hardening / polish

- Verify email forwarding/MX after Cloudflare DNS move (MX/SPF records preserved; old `_acme-challenge` TXT records still present and harmless).
- Non-root runtime containers hardening (from earlier): run `blog` and `caddy` as non-root where practical.
- Optional: per-post dynamic OG banners (title overlay) instead of using the site banner for un-covered posts; add Lists content kind/nav if more lists are migrated later.
- Optional: auto-open Studio sidebar after OAuth callback.

## Context for resuming

- Branch `main`, production live; `spike/nuxt-studio` branch exists for history.
- Production: VPS `/opt/yayyuverse` (`ssh hostinger-yayyu`), Compose `blog` + `caddy`; server `.env` has Studio OAuth/session + R2 S3 vars; legacy volumes retained.
- R2 bucket `yayyu-media`, public URL `https://media.yayyu.com`; ignored `blog/.env.r2` has local R2 credentials (do not commit).
- GitHub OAuth callback: `https://yayyu.com/__nuxt_studio/auth/github`; moderators `oldmanscreaming@gmail.com`, `jalwan.waheed@gmail.com`, `rayyaibrahim97@gmail.com`.
- Key docs: `docs/studio-guide.md`, `docs/architecture.md`, `docs/content-model.md`, `docs/deployment.md`, `docs/design-system.md`.
