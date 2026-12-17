export type PostKind = 'essay' | 'journal'

export interface Tag {
  id: string
  name: string
  slug: string
  count?: number
}

export interface MediaImage {
  url: string
  alt: string
}

export interface PostSummary {
  id: string
  title: string
  slug: string
  path: string
  kind: PostKind
  showInHomeJournal: boolean
  excerpt: string
  featured: boolean
  featuredOrder?: number
  publishedDate: string
  cover: MediaImage | null
  tags: Tag[]
  sourceLabel?: string
  sourceUrl?: string
}

export interface PostDetail extends PostSummary {
  html: string
  markdown: string
  body?: unknown
  readingMinutes: number
}

export interface SiteSettings {
  siteTitle: string
  tagline: string
  homeIntro: string
  footerNote: string
}

export interface AboutContent {
  title: string
  tagline: string
  focus: string
  location: string
  portrait: MediaImage | null
  html: string
  markdown: string
  body?: unknown
}
