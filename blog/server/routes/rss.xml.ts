import { queryCollection } from '@nuxt/content/server'
import { mapContentToPost, mapSiteSettings, sortPostsByDate, toPostSummary } from '~~/shared/utils/content'

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || 'http://localhost:3000').replace(/\/$/, '')

  const [postDocs, siteDoc] = await Promise.all([
    queryCollection(event, 'posts').all(),
    queryCollection(event, 'site').first(),
  ])
  const posts = sortPostsByDate(postDocs.map(doc => mapContentToPost(doc as Record<string, any>))).map(toPostSummary)
  const site = mapSiteSettings(siteDoc as Record<string, any> | null)

  const items = posts.map((post) => {
    const path = post.kind === 'journal' ? `/journal/${post.slug}` : `/posts/${post.slug}`
    return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteUrl}${path}</link>
      <guid isPermaLink="true">${siteUrl}${path}</guid>
      <pubDate>${new Date(post.publishedDate).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
      ${post.kind === 'journal' ? '<category>Journal</category>' : ''}
      ${post.tags.map(tag => `<category>${escapeXml(tag.name)}</category>`).join('')}
    </item>`
  }).join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.siteTitle)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(site.tagline)}</description>
    <language>en</language>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`

  setHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  return xml
})
