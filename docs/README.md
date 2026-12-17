# Yayyuverse Documentation

Yayyuverse is Yayyu’s personal blog: “A small universe of notes and days.” It combines long-form essays, short journal entries, and an About page, edited through Nuxt Studio and stored as Markdown/YAML in Git.

## Guides

- [Architecture](architecture.md) — Nuxt 4, Nuxt Content, Nuxt Studio, Cloudflare R2, and deployment flow
- [Content model](content-model.md) — content files, fields, home-page rules, and authoring workflow
- [Design system](design-system.md) — brand, colors, contrast, typography, components, logo, and artwork
- [Development](development.md) — local setup, commands, and troubleshooting
- [Decisions](decisions.md) — key product and technical decisions
- [Deployment](deployment.md) — VPS architecture, DNS/R2, secrets, backups, CI/CD
- [Studio editing guide](studio-guide.md) — access, editing workflow, homepage limitations, Comark formatting, Studio quirks
- [Next up](next-up.md) — completed banner/favicon/content work and remaining tasks: Yayyu Studio access, optional Home fields, hardening
- [Nuxt Studio spike](spike-nuxt-studio.md) — evaluation, pilot results, and upstream workarounds

## Quick links

- Blog app: `blog/` (Nuxt 4 SSR + Nuxt Content + Nuxt Studio)
- Editable content: `blog/content/` (`posts/*.md`, `site.yml`, `about.md`)
- Production editor: https://yayyu.com/_studio
- Media: Cloudflare R2 bucket `yayyu-media`, served at https://media.yayyu.com
- Legacy CMS source (archived for rollback): `cms/` (Orchard Core 3.0.1 / .NET 10)
- Agent instructions: root `AGENTS.md`, `blog/AGENTS.md`, legacy `cms/AGENTS.md`
- Logo comparison sandbox: `/logo-lab` (no-index)
