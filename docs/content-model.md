# Content Model & Authoring Guide

All content is edited in Orchard Core admin (`/Admin` → Content → Content Items). The Nuxt blog never hardcodes personal copy.

## Post

A single `Post` content type covers both **Essays** and **Journal** entries.

| Field | Type | Notes |
| --- | --- | --- |
| Title | TitlePart | Shown on cards and article page. Generates slug (`/posts/...` or `/journal/...` in frontend). |
| Kind | Text predefined list | `Essay` (default) or `Journal`. |
| Excerpt | TextArea | Short summary shown on cards and article header. Optional for journals. |
| Cover Image | MediaField | Optional. Upload/select image; overrides built-in default cover. |
| Published Date | DateTimeField | Controls ordering across home/lists/related. |
| Tags | TaxonomyField (`Tags`) | Shared topics; links to `/tags/[slug]`. |
| Feature on home page | Boolean | Eligible for the home Featured section (essays and journals). |
| Show in home Journal section | Boolean | Journal entries only; opt-in to the home Journal section. |
| Markdown body | MarkdownBodyPart | Main article/entry content (rendered to HTML). |

### How flags interact with the home page

1. **Featured:** any post with *Feature on home page* ticked appears in Featured (one lead story + up to two side stories). Side slots fill with newest essays if fewer than three posts are featured. Journals only enter Featured when ticked.
2. **Latest writing:** newest essays not already placed in Featured.
3. **From the journal:** journal entries with *Show in home Journal section* ticked that are not already in Featured, up to 3. The section is hidden if none are ticked. Header link: “View all journal entries” → `/journal`.
4. **Topics:** all posts counted; clicking a topic opens `/tags/[slug]`.

The `/journal` page always lists all published journal entries, regardless of either checkbox.

### Default cover behavior

When **Cover Image** is empty, cards display one of five built-in fruit-planet illustrations selected deterministically from the post ID. Article detail pages show no hero image. Upload a Cover Image to use Yayyu’s own artwork.

## AboutPage

| Field | Notes |
| --- | --- |
| Title | Displayed as the About page heading (e.g., “About”). |
| Tagline | Shown under the heading, e.g., “Writer, public policy graduate, and Babaa to Rayaa and Rayyan.” |
| Focus | Short focus line, e.g., “Writing · Everyday life · Things I’m learning”. |
| Location | Shown as “Based in” — currently “Malé, Maldives”. |
| Portrait | Optional. When empty, the frontend shows the animated fruit planet with labeled orbiting moons Rayaa & Rayyan. |
| Markdown body | Real biography content. |

## SiteSettings

| Field | Current value |
| --- | --- |
| SiteTitle | `Yayyuverse` |
| Tagline | `A small universe of notes and days.` |
| HomeIntro | `I'm Yayyu. This is my little corner of the internet for notes, journals, and whatever I'm currently curious about.` |
| FooterNote | `© 2026 Yayyuverse. All rights reserved.` |

Update these in CMS to change hero copy, brand name, page titles, footer, RSS title, etc.

## Tags taxonomy

Vocabulary `Tags` contains terms with display name + slug (`Notes`, `Everyday`, `Reading`, `Ideas`, `Life` seeded). Yayyu can add/rename topics in the taxonomy; posts reference them through the Tags field.

## Seed content

`cms/Recipes/yayyu.recipe.json` seeds:

- 5 lorem ipsum essays (1 featured)
- 3 lorem ipsum journal entries (1 featured, 2 opted into home Journal section)
- Real AboutPage (bio, Babaa/Rayaa/Rayyan, Malé) and real SiteSettings
- No post cover images and no About portrait — the frontend default artwork is used

## Yayyu’s routine

- **Write an essay:** Content → Content Items → Post → fill title, kind `Essay`, excerpt, optional cover, tags, body, tick Featured if desired → Publish.
- **Write a journal entry:** same, choose kind `Journal`; optionally tick *Show in home Journal section* and/or *Feature on home page*.
- **Change homepage copy/name:** Site Settings content item.
- **Change bio/portrait:** About Page content item (upload portrait to replace the planet illustration).
- Uploaded images live in the Orchard media library and are served from `/media/...`.
