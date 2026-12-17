# Nuxt Studio Editing Guide

## Access

- Production editor: **https://yayyu.com/_studio**
- `admin.yayyu.com` redirects to `https://yayyu.com/_studio`.
- Sign in with GitHub using an allowed moderator email (`oldmanscreaming@gmail.com`, `jalwan.waheed@gmail.com`, `rayyaibrahim97@gmail.com`).
- After login, Studio loads over the site preview. If the sidebar is collapsed, click the floating Studio button in the bottom-left corner.
- Local development: run `cd blog && bun run dev`; Studio opens from the same floating button with no OAuth. Edits write directly to `blog/content/`.

## What Studio edits

Studio edits content files in `blog/content/`:

| Studio location | File(s) | What you can edit |
| --- | --- | --- |
| Content → Posts | `content/posts/*.md` | Create/rename/delete posts; frontmatter form (title, kind, description, tags, dates, featured, cover, source fields) + TipTap body |
| Content → Files → Site | `content/site.yml` | `siteTitle`, `tagline`, `homeIntro`, `footerNote` (home headline/intro and footer copy) |
| Content → Files → About | `content/about.md` | About form fields + Markdown biography |
| Media | Cloudflare R2 `studio/` prefix | Upload/browse/delete media; public URLs `https://media.yayyu.com/studio/...` |

Publishing: Review → fill commit message → Publish. Studio commits to `main` with the GitHub OAuth token; GitHub Actions rebuilds and deploys the VPS.

## Homepage editability

The homepage (`app/pages/index.vue`) is a composed template, not a single content document, so Studio does not offer an “Edit this page” entry for it.

- **Editable now:** Content → Files → **Site** controls `siteTitle`, `tagline` (big hero headline), `homeIntro`, and `footerNote`.
- **Editable now:** Posts control all post cards, Featured, Latest writing, From the journal, and Topics.
- **Template copy (in code):** eyebrow “Notes by Yayyu”, aside blurb “A small corner of the internet…”, “Read about Yayyu”, section headings/labels.
- To make more homepage copy editable later, add a `home` data collection/file (or extra `site.yml` fields) and wire those fields into `index.vue`; layout/design remains in Vue code.

## Comark formatting banner

Studio 1.8 uses the **Comark** Markdown parser/serializer. If a raw content file differs from Comark’s canonical syntax (YAML quoting/order, spacing, MDC formatting), Studio shows:

> Comark formatting available — This file doesn't match standard Comark syntax…

This is **not an error**. Click **Apply** to convert the file to canonical Comark formatting and make it publish-ready; subsequent edits save canonically and the banner should not return. Studio may normalize YAML (e.g. quote numeric strings such as `featuredOrder: '1'`); our content mapping handles numeric strings.

All seed content (`about.md`, `site.yml`, `posts/*.md`) was matched to Studio’s own canonical output (`contentFromDocument`) and the duplicate `description` key in `consectetur-adipiscing-elit.md` was removed, so existing files should open without the banner. Canonical output keeps core fields first (`title`, `description`) then schema/DB field order (e.g. posts: `featured`, `featuredOrder`, `kind`, `publishedDate`, `showInHomeJournal`, `sourceLabel`, `sourceUrl`, `tags`; `site.yml`: `footerNote`, `homeIntro`, `siteTitle`, `tagline`), and preserves a blank line before nested lists. If a future file triggers the banner after hand-editing, clicking Apply once is safe.

## Known Studio quirks / workarounds

- **Task lists:** avoid GFM `- [ ]` / `- [x]` checkboxes in Markdown. Studio 1.8.2’s visual editor parses them as inline “Input” MDC component chips instead of clickable checkboxes. Use normal bullet lists with `~~strikethrough~~` for completed items; site CSS renders completed items with a checkmark marker + muted strikethrough (as in `the-bucket-list.md`). Task-list CSS remains for future Studio fixes.
- **“Conflict Detected”:** means the raw GitHub file differs from the built website content. Rebuild/pull latest `main`, ensure custom fields do not collide with reserved Nuxt Content names (`excerpt` is reserved; use `description` for summaries), then open again.
- **“File not found on GitHub: content/...”:** check `studio.repository.rootDir` is `blog` (monorepo layout).
- **External media public URLs:** `app/plugins/studio-media-public-url.client.ts` works around Nuxt Studio #597 (media list losing the public URL). Do not remove without checking thumbnails and inserted media URLs.
- **R2 credentials:** `blog/modules/r2-blob.ts` makes NuxtHub Blob read `S3_*` env vars at runtime; local dev without R2 env falls back to `.data/blob`.
- **Prose build workaround:** Nuxt 4.7.1 + Nuxt Content 3.17 fails on global `Prose*` components; we render native HTML tags (`public.mdc.components.prose = false`), so Markdown internal links are native `<a>`.
- **NuxtHub database warning** during build is expected: `@nuxt/nuxthub` detection comes from `@nuxthub/core`; we only use blob storage and Nuxt Content uses local SQLite.
- **Comark formatting on publish:** if you edit a file before clicking Apply, Studio applies canonical formatting on save; publish diffs may include YAML reformatting. That is expected.

## Content conventions

- Post summary/excerpt uses standard `description` frontmatter (never `excerpt`).
- `kind`: `Essay` or `Journal`; both live in `content/posts/`.
- `featuredOrder` (optional integer as number/string): lower numbers appear first in Featured; `1` pins the large lead.
- `publishedDate` is an ISO string; displayed in site timezone `Indian/Maldives`.
- Source attribution for imported posts: optional `sourceLabel` + `sourceUrl`; detail pages render “Originally published on {sourceLabel} on {date}”.
- Media uploads go to R2 under the `studio/` prefix; Git commits contain URLs only.
