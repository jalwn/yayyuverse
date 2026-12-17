# Content Model & Authoring Guide

All content is stored in `blog/content/`, edited either in Git locally or through Nuxt Studio at `https://yayyu.com/_studio`. Components never hardcode Yayyu’s personal copy.

## Files

| File | Purpose |
| --- | --- |
| `content/posts/*.md` | Essays and journal entries (one Markdown file per post) |
| `content/site.yml` | Site title, tagline, home intro, footer note |
| `content/about.md` | About page fields + Markdown biography |

The filename (without `.md`) becomes the post slug. Studio can create/rename/delete files and edits frontmatter as a form.

## Post frontmatter

```yaml
---
title: Lorem ipsum dolor sit amet
kind: Essay # Essay | Journal
description: Short summary shown on cards and article header.
featured: true
featuredOrder: 1 # optional; lower numbers appear first in Featured
showInHomeJournal: false
publishedDate: '2026-12-08T09:00:00Z'
tags:
  - Notes
  - Reading
cover: https://media.yayyu.com/studio/example.jpg # optional
sourceLabel: YAYYU # optional attribution label
sourceUrl: https://yayyu.wordpress.com/the-bucket-list/ # optional original link
---
```

| Field | Notes |
| --- | --- |
| `title` | Shown on cards and article page; slug comes from filename. |
| `kind` | `Essay` or `Journal`. |
| `description` | Short summary/excerpt. **Do not use `excerpt`:** Nuxt Content reserves/overwrites that key. |
| `featured` | Eligible for the home Featured section (essays and journals). |
| `featuredOrder` | Optional integer; featured posts sort by this ascending (lower = earlier), then by `publishedDate` descending. Use `1` to pin the large Featured lead. |
| `showInHomeJournal` | Journal entries only; opt in to the home Journal section. |
| `publishedDate` | ISO date/time string; controls ordering. |
| `tags` | Shared topics; slugified for `/tags/[slug]`. |
| `cover` | Optional media URL (e.g. R2 public URL). Overrides built-in default cover. |
| `sourceLabel` / `sourceUrl` | Optional attribution for imported posts; detail pages show “Originally published on {sourceLabel} on {date}” linking to the original. |

Dates render in the site timezone (`Indian/Maldives`). For completed checklist-style list items, use Markdown strikethrough (`~~done item~~`) rather than GFM task-list checkboxes — Studio’s visual editor currently parses `- [ ]` as inline Input components, while strikethrough edits cleanly and matches the original WordPress formatting.

Studio may show a “Comark formatting available” banner for files not in Comark’s canonical syntax; clicking **Apply** normalizes the file once without changing content. See `docs/studio-guide.md`.

The Markdown body supports standard Markdown and MDC components in `app/components/content/` (e.g. `::callout{title="..."}...::`).

### How flags interact with the home page

1. **Featured:** any post with `featured: true` appears in Featured (one lead + up to two side stories). Side slots fill with newest essays if fewer than three are featured. Journals only enter Featured when featured.
2. **Latest writing:** newest essays not already placed in Featured.
3. **From the journal:** journal entries with `showInHomeJournal: true` not already in Featured, up to 3. Section hides if none qualify. Header link: “View all journal entries” → `/journal`.
4. **Topics:** all posts counted; clicking a topic opens `/tags/[slug]`.

`/journal` always lists all journal entries regardless of either checkbox. `/posts` lists essays only.

### Default cover behavior

When `cover` is empty, cards display one of five built-in fruit-planet SVGs selected deterministically from the post ID. Article detail pages omit the hero image. Upload a cover via Studio to use Yayyu’s own artwork.

## About page (`about.md`)

Frontmatter: `title`, `description`, `tagline`, `focus`, `location`, optional `portrait` (media URL). Body is Markdown.

- **Tagline:** shown under the heading.
- **Focus:** short focus line (e.g. “Writing · Everyday life · Things I’m learning”).
- **Location:** shown as “Based in” (currently “Malé, Maldives”).
- **Portrait:** optional; when empty, `AboutPlanet` shows the animated fruit planet with Rayaa & Rayyan moons.
- Body contains Yayyu’s biography.

## Site settings (`site.yml`)

| Field | Current value |
| --- | --- |
| `siteTitle` | `Yayyuverse` |
| `tagline` | `A small universe of notes and days.` |
| `homeIntro` | `I'm Yayyu. This is my little corner of the internet for notes, journals, and whatever I'm currently curious about.` |
| `footerNote` | `© 2026 Yayyuverse. All rights reserved.` |

Update in Studio or directly in the file to change hero copy, page titles, footer, and RSS title.

## Tags

Tags are plain strings in each post’s `tags` array; there is no separate taxonomy file. Tag names are slugified for `/tags/[slug]` and counts are computed from all posts. Seeded tags: `Notes`, `Everyday`, `Reading`, `Ideas`, `Life`.

## Seed content

- 5 lorem ipsum essays (1 featured)
- 3 lorem ipsum journal entries (1 featured, 2 opted into home Journal section)
- Real About page (bio, Babaa/Rayaa/Rayyan, Malé) and real site settings
- No cover images or About portrait — frontend default artwork is used

## Yayyu’s routine

- **Write an essay:** open `https://yayyu.com/_studio` → Posts → New file → set kind `Essay`, title, description, tags, optional cover, body → optionally enable Featured → Publish (commit message) → wait for GitHub Actions deploy.
- **Write a journal entry:** same, choose `Journal`; optionally enable “Show in home Journal section” and/or “Featured”.
- **Change homepage copy/name:** edit `site.yml` in Studio.
- **Change bio/portrait:** edit `about.md` in Studio; upload a portrait to R2 via the media picker to replace the planet illustration.
- **Media:** uploaded through Studio → stored in R2 bucket `yayyu-media` under `studio/` → referenced by `https://media.yayyu.com/studio/...`. Media files are not committed to Git.
- **Publishing:** Studio commits content changes to `main`; GitHub Actions runs typecheck/build and deploys to the VPS.
