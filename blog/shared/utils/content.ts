import type { AboutContent, PostDetail, PostSummary, SiteSettings, Tag } from '../types/blog'

export const defaultSiteSettings: SiteSettings = {
  siteTitle: 'Yayyuverse',
  tagline: 'A small universe of notes and days.',
  homeIntro: "I'm Yayyu. This is my little corner of the internet for notes, journals, and whatever I'm currently curious about.",
  footerNote: '© 2026 Yayyuverse. All rights reserved.',
}

export function slugifyTag(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function extractText(node: unknown): string {
  if (!node)
    return ''
  if (typeof node === 'string')
    return node
  if (Array.isArray(node))
    return node.map(extractText).join(' ')
  if (typeof node === 'object') {
    const record = node as Record<string, unknown>
    let text = ''
    if (typeof record.value === 'string')
      text += `${record.value} `
    if (record.children)
      text += extractText(record.children)
    return text
  }
  return ''
}

function mapTags(raw: unknown): Tag[] {
  if (!Array.isArray(raw))
    return []
  return raw
    .filter((tag): tag is string => typeof tag === 'string' && tag.trim().length > 0)
    .map((name) => {
      const slug = slugifyTag(name)
      return { id: slug, name, slug }
    })
}

function docSlug(path: string): string {
  return path.split('/').filter(Boolean).pop() ?? ''
}

export function mapContentToPost(doc: Record<string, any>): PostDetail {
  const path = String(doc.path ?? '')
  const slug = docSlug(path)
  const kind = String(doc.kind ?? '').toLowerCase() === 'journal' ? 'journal' : 'essay'
  const words = extractText(doc.body).trim().split(/\s+/).filter(Boolean).length
  const title = String(doc.title ?? doc.stem ?? '')
  const featuredOrderValue = doc.featuredOrder === undefined || doc.featuredOrder === null || doc.featuredOrder === ''
    ? undefined
    : Number(doc.featuredOrder)
  const featuredOrder = typeof featuredOrderValue === 'number' && Number.isFinite(featuredOrderValue)
    ? featuredOrderValue
    : undefined

  return {
    id: String(doc.id ?? slug),
    title,
    slug,
    path,
    kind,
    showInHomeJournal: Boolean(doc.showInHomeJournal),
    excerpt: String(doc.description ?? ''),
    featured: Boolean(doc.featured),
    featuredOrder,
    publishedDate: String(doc.publishedDate ?? ''),
    cover: typeof doc.cover === 'string' && doc.cover
      ? { url: doc.cover, alt: title }
      : null,
    tags: mapTags(doc.tags),
    sourceLabel: typeof doc.sourceLabel === 'string' && doc.sourceLabel ? doc.sourceLabel : undefined,
    sourceUrl: typeof doc.sourceUrl === 'string' && doc.sourceUrl ? doc.sourceUrl : undefined,
    html: '',
    markdown: '',
    body: doc.body,
    readingMinutes: Math.max(1, Math.round(words / 200)),
  }
}

export function toPostSummary(post: PostDetail): PostSummary {
  const { html: _html, markdown: _markdown, readingMinutes: _readingMinutes, body: _body, ...summary } = post
  return summary
}

export function sortPostsByDate(posts: PostDetail[]): PostDetail[] {
  return [...posts].sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
}

export function mapSiteSettings(doc: Record<string, any> | null | undefined): SiteSettings {
  if (!doc)
    return defaultSiteSettings
  return {
    siteTitle: String(doc.siteTitle || defaultSiteSettings.siteTitle),
    tagline: String(doc.tagline || defaultSiteSettings.tagline),
    homeIntro: String(doc.homeIntro || defaultSiteSettings.homeIntro),
    footerNote: String(doc.footerNote || defaultSiteSettings.footerNote),
  }
}

export function mapAboutContent(doc: Record<string, any>): AboutContent {
  const title = String(doc.title ?? 'About')
  return {
    title,
    tagline: String(doc.tagline ?? ''),
    focus: String(doc.focus ?? ''),
    location: String(doc.location ?? ''),
    portrait: typeof doc.portrait === 'string' && doc.portrait
      ? { url: doc.portrait, alt: `Portrait of ${title}` }
      : null,
    html: '',
    markdown: '',
    body: doc.body,
  }
}
