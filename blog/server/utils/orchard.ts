import type { AboutContent, PostDetail, PostSummary, SiteSettings, Tag } from '~~/shared/types/blog'

interface OrchardFile {
  url: string
  path: string
  mediaText?: string
}

interface OrchardMedia {
  files?: OrchardFile[]
}

interface OrchardTag {
  contentItemId: string
  displayText: string
  path: string
}

interface OrchardTermItems {
  termContentItems?: OrchardTag[]
}

interface OrchardPost {
  contentItemId: string
  displayText: string
  path: string
  kind?: string
  showInHomeJournal?: boolean
  excerpt?: string
  featured?: boolean
  publishedDate?: string
  publishedUtc?: string
  coverImage?: OrchardMedia | null
  markdownBody?: { html?: string, markdown?: string } | null
  tags?: OrchardTermItems | null
}

interface OrchardAboutPage {
  displayText: string
  tagline?: string
  focus?: string
  location?: string
  portrait?: OrchardMedia | null
  markdownBody?: { html?: string, markdown?: string } | null
}

interface OrchardSiteSettings {
  siteTitle?: string
  tagline?: string
  homeIntro?: string
  footerNote?: string
}

interface OrchardTaxonomy {
  taxonomy?: {
    contentItems?: OrchardTag[]
  }
}

interface OrchardResponse<T> {
  data?: T
  errors?: Array<{ message: string }>
}

export const defaultSiteSettings: SiteSettings = {
  siteTitle: 'Yayyuverse',
  tagline: 'A small universe of notes and days.',
  homeIntro: "I'm Yayyu. This is my little corner of the internet for notes, journals, and whatever I'm currently curious about.",
  footerNote: '© 2026 Yayyuverse. All rights reserved.',
}

const POST_FIELDS = `
  contentItemId
  displayText
  path
  kind
  showInHomeJournal
  excerpt
  featured
  publishedDate
  publishedUtc
  coverImage {
    files { url path mediaText }
  }
  tags {
    termContentItems { ... on Tag { contentItemId displayText path } }
  }
`

const POSTS_QUERY = `
  query Posts {
    post { ${POST_FIELDS} }
  }
`

const FULL_POSTS_QUERY = `
  query FullPosts {
    post {
      ${POST_FIELDS}
      markdownBody { html markdown }
    }
  }
`

const ABOUT_QUERY = `
  query About {
    aboutPage {
      displayText
      tagline
      focus
      location
      portrait { files { url path mediaText } }
      markdownBody { html markdown }
    }
  }
`

const SITE_QUERY = `
  query Site {
    siteSettings {
      siteTitle
      tagline
      homeIntro
      footerNote
    }
  }
`

const TAXONOMY_QUERY = `
  query Tags {
    taxonomy {
      taxonomy { contentItems { ... on Tag { contentItemId displayText path } } }
    }
  }
`

async function orchardQuery<T>(query: string): Promise<T> {
  const config = useRuntimeConfig()
  const cmsUrl = (config.cmsUrl || 'http://localhost:5050').replace(/\/$/, '')

  let result: OrchardResponse<T>
  try {
    result = await $fetch<OrchardResponse<T>>(`${cmsUrl}/api/graphql`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { query },
      timeout: 10000,
    })
  }
  catch (error) {
    console.error('[orchard] GraphQL request failed:', error)
    throw createError({
      statusCode: 503,
      statusMessage: 'The content service is temporarily unavailable.',
    })
  }

  if (result.errors?.length || !result.data) {
    console.error('[orchard] GraphQL errors:', result.errors)
    throw createError({
      statusCode: 502,
      statusMessage: 'The content service returned an error.',
    })
  }

  return result.data
}

function mediaUrl(url: string): string {
  if (!url)
    return ''
  if (/^https?:\/\//.test(url))
    return url
  const config = useRuntimeConfig()
  const base = (config.public.cmsUrl || 'http://localhost:5050').replace(/\/$/, '')
  return `${base}${url.startsWith('/') ? '' : '/'}${url}`
}

function mapCover(media?: OrchardMedia | null, fallbackAlt = ''): { url: string, alt: string } | null {
  const file = media?.files?.[0]
  if (!file?.url)
    return null
  return {
    url: mediaUrl(file.url),
    alt: file.mediaText || fallbackAlt,
  }
}

function mapTags(tags?: OrchardTermItems | null): Tag[] {
  return (tags?.termContentItems ?? []).map(tag => ({
    id: tag.contentItemId,
    name: tag.displayText,
    slug: tag.path,
  }))
}

function postSlug(path: string): string {
  return path.split('/').filter(Boolean).pop() ?? path
}

function mapPost(post: OrchardPost): PostDetail {
  const slug = postSlug(post.path)
  const markdown = post.markdownBody?.markdown ?? ''
  const words = markdown.trim().split(/\s+/).filter(Boolean).length

  const kind = (post.kind ?? '').toLowerCase() === 'journal' ? 'journal' : 'essay'

  return {
    id: post.contentItemId,
    title: post.displayText,
    slug,
    path: post.path,
    kind,
    showInHomeJournal: Boolean(post.showInHomeJournal),
    excerpt: post.excerpt ?? '',
    featured: Boolean(post.featured),
    publishedDate: post.publishedDate ?? post.publishedUtc ?? new Date().toISOString(),
    cover: mapCover(post.coverImage, post.displayText),
    tags: mapTags(post.tags),
    html: post.markdownBody?.html ?? '',
    markdown,
    readingMinutes: Math.max(1, Math.round(words / 200)),
  }
}

function toSummary(post: PostDetail): PostSummary {
  const { html: _html, markdown: _markdown, readingMinutes: _readingMinutes, ...summary } = post
  return summary
}

function sortPosts(posts: PostDetail[]): PostDetail[] {
  return [...posts].sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
}

export async function getPosts(): Promise<PostSummary[]> {
  const data = await orchardQuery<{ post: OrchardPost[] }>(POSTS_QUERY)
  return sortPosts((data.post ?? []).map(mapPost)).map(toSummary)
}

export async function getPostBySlug(slug: string): Promise<{ post: PostDetail, related: PostSummary[] } | null> {
  const data = await orchardQuery<{ post: OrchardPost[] }>(FULL_POSTS_QUERY)
  const posts = sortPosts((data.post ?? []).map(mapPost))
  const post = posts.find(item => item.slug === slug)
  if (!post)
    return null

  const sameKind = posts.filter(item => item.id !== post.id && item.kind === post.kind)
  const tagMatches = sameKind.filter(item => item.tags.some(tag => post.tags.some(postTag => postTag.id === tag.id)))
  const relatedPool = [
    ...tagMatches,
    ...sameKind.filter(item => !tagMatches.some(match => match.id === item.id)),
  ].slice(0, 3).map(toSummary)

  return { post, related: relatedPool }
}

export async function getTags(): Promise<Tag[]> {
  const data = await orchardQuery<{ taxonomy: OrchardTaxonomy[] }>(TAXONOMY_QUERY)
  const taxonomy = data.taxonomy?.[0]
  return (taxonomy?.taxonomy?.contentItems ?? []).map(tag => ({
    id: tag.contentItemId,
    name: tag.displayText,
    slug: tag.path,
  }))
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await orchardQuery<{ siteSettings: OrchardSiteSettings[] }>(SITE_QUERY)
  const settings = data.siteSettings?.[0]
  if (!settings)
    return defaultSiteSettings

  return {
    siteTitle: settings.siteTitle || defaultSiteSettings.siteTitle,
    tagline: settings.tagline || defaultSiteSettings.tagline,
    homeIntro: settings.homeIntro || defaultSiteSettings.homeIntro,
    footerNote: settings.footerNote || defaultSiteSettings.footerNote,
  }
}

export async function getAboutContent(): Promise<AboutContent | null> {
  const data = await orchardQuery<{ aboutPage: OrchardAboutPage[] }>(ABOUT_QUERY)
  const page = data.aboutPage?.[0]
  if (!page)
    return null

  return {
    title: page.displayText || 'About',
    tagline: page.tagline ?? '',
    focus: page.focus ?? '',
    location: page.location ?? '',
    portrait: mapCover(page.portrait, `Portrait of ${page.displayText || 'Yayyu'}`),
    html: page.markdownBody?.html ?? '',
    markdown: page.markdownBody?.markdown ?? '',
  }
}
