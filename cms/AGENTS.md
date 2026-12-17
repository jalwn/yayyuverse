# CMS Agent Guide (`cms/`) — LEGACY / ARCHIVED

> Archived 2026-12: production now uses Nuxt Content + Nuxt Studio (`blog/content/`, https://yayyu.com/_studio). This Orchard Core source is retained only for rollback/history; do not add new features here.

Orchard Core 3.0.1 headless CMS on .NET 10 (`net10.0`) using PostgreSQL via `YesSql.Provider.PostgreSql`, exposed through GraphQL.

## Key files

| Path | Purpose |
| --- | --- |
| `Program.cs` | Orchard setup, `AddSetupFeatures("OrchardCore.AutoSetup")` |
| `cms.csproj` | `OrchardCore.Application.Cms.Targets` 3.0.1, `OrchardCore.Logging.NLog` |
| `appsettings.json` | Committed structure with dummy placeholder credentials only |
| `appsettings.Development.example.json` | Committed local example |
| `appsettings.Production.example.json` | Committed production example |
| `appsettings.Development.json` | Ignored local real credentials |
| `appsettings.Production.json` | Ignored production credentials on server |
| `Recipes/yayyu.recipe.json` | Source of truth for features, roles, content model, seed content |

## Content model (recipe)

- **Post** — `TitlePart`, `AutoroutePart` (`posts/...`), `MarkdownBodyPart`, custom `Post` part:
  - `Kind` — TextField predefined list: `Essay` / `Journal` (default `Essay`)
  - `Excerpt` — TextArea
  - `CoverImage` — optional MediaField (not seeded; built-in frontend covers used when empty)
  - `PublishedDate` — DateTimeField
  - `Tags` — TaxonomyField linked to `Tags` taxonomy
  - `Featured` — BooleanField (any kind; controls home Featured section)
  - `ShowInHomeJournal` — BooleanField (Journal entries only; controls home Journal strip)
- **Tag** + **Tags** taxonomy — generic topics (`Notes`, `Everyday`, `Reading`, `Ideas`, `Life` seeded)
- **AboutPage** — TitlePart + MarkdownBodyPart + custom fields `Tagline`, `Focus`, `Location`, `Portrait` (portrait optional; frontend uses `AboutPlanet` fallback)
- **SiteSettings** — TitlePart + fields `SiteTitle`, `Tagline`, `HomeIntro`, `FooterNote`

Seed posts are lorem ipsum; AboutPage and SiteSettings contain real Yayyuverse copy. Seed posts intentionally have no CoverImage and AboutPage has no Portrait.

## GraphQL

- Endpoint: `http://localhost:5050/api/graphql`
- Feature enabled: `OrchardCore.Apis.GraphQL`
- Recipe `Roles` step grants `Anonymous` and `Authenticated` `ViewContent` + `ExecuteGraphQL` so the public frontend can read published content.
- Main queries live in `blog/server/utils/orchard.ts`; inspect schema via introspection when adding fields.
- Typical query fields: `post { contentItemId displayText path kind showInHomeJournal excerpt featured publishedDate coverImage { files { url path mediaText } } markdownBody { html markdown } tags { termContentItems { ... on Tag { contentItemId displayText path } } } }`, plus `aboutPage`, `siteSettings`, `taxonomy`.

## Local setup and reset

```bash
# repo root
cp .env.example .env
# edit .env with local Postgres credentials
docker compose up -d postgres

cd cms
cp appsettings.Development.example.json appsettings.Development.json
# edit real local AdminPassword / DatabaseConnectionString
ASPNETCORE_ENVIRONMENT=Development ASPNETCORE_URLS=http://localhost:5050 dotnet run --no-launch-profile
```

First-time site setup: open http://localhost:5050, complete the setup wizard with PostgreSQL, and choose the **Yayyu Blog** (`YayyuBlog`) recipe. AutoSetup config exists in settings, but the wizard + recipe is the reliable path used locally. Site timezone must be `Indian/Maldives`.

Reset local CMS data:

```bash
# stop cms process on :5050
docker compose down -v
docker compose up -d postgres
rm -rf cms/App_Data
# restart CMS, complete setup wizard with YayyuBlog recipe
```

When changing the recipe, also apply the same changes to the running database (re-seed for dev, or update content items in admin) — changing the recipe file alone does not alter an existing site.

## Media

- Orchard media library stores runtime uploads under `wwwroot/media/` (gitignored).
- Seed artwork is not stored in CMS media; fruit-planet illustrations are built into the Nuxt frontend.

## Rules

- Never commit real passwords or connection strings; committed `appsettings.json` must contain dummy/placeholder values only.
- Keep `appsettings.*.example.json` in sync with config shape.
- Update recipe and docs when adding/removing fields or features.
- Verify GraphQL response after recipe/content changes.
