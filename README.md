# Yayyuverse

Personal blog for **Yayyu** — “A small universe of notes and days.” Built with Nuxt 4 (SSR), Nuxt Content, Nuxt Studio, and Cloudflare R2.

## Docs

- [docs/README.md](docs/README.md) — documentation index
- [docs/architecture.md](docs/architecture.md) — system, data flow, Studio, R2, workarounds
- [docs/content-model.md](docs/content-model.md) — content fields and authoring guide
- [docs/design-system.md](docs/design-system.md) — brand, tokens, components, logo, artwork
- [docs/development.md](docs/development.md) — local setup and troubleshooting
- [docs/decisions.md](docs/decisions.md) — key decisions
- [docs/deployment.md](docs/deployment.md) — production VPS, DNS/R2, backups, CI/CD
- [docs/spike-nuxt-studio.md](docs/spike-nuxt-studio.md) — Nuxt Studio evaluation and pilot notes

## Quick start

```bash
cd blog
bun install
bun run dev
```

Open http://localhost:3000. Local Nuxt Studio opens from the floating button in the bottom-left corner (no OAuth needed in dev). R2 env vars are optional locally; without them media falls back to `.data/blob`.

Content lives in `blog/content/` and is also editable in production at https://yayyu.com/_studio. `cms/` is archived Orchard Core source kept for rollback/history only.

## Verification

```bash
cd blog
npx nuxi typecheck
bun run build
```

## Common commands (`just`)

```bash
just --list
just blog       # local Nuxt dev
just check      # typecheck + production build
just deploy     # SSH deploy from local machine
just backup     # run backup on VPS
```
